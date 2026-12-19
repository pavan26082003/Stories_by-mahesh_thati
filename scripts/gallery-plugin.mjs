import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { galleryFolders, imageExtensions, videoExtensions } from './gallery-folders.mjs'

const VIRTUAL_ID = 'virtual:gallery'
const RESOLVED_ID = '\0virtual:gallery'
const metaCache = new Map()

function galleryRoot(root) {
  return path.join(root, 'public', 'media', 'gallery')
}

function ensureFolders(root) {
  for (const category of galleryFolders) {
    fs.mkdirSync(path.join(galleryRoot(root), category.folder), { recursive: true })
  }
}

function isMediaFile(name) {
  const ext = path.extname(name).toLowerCase()
  return imageExtensions.has(ext) || videoExtensions.has(ext)
}

function encodePathSegment(value) {
  return encodeURIComponent(value).replaceAll('%2B', '+')
}

function publicUrl(folder, file) {
  return `/media/gallery/${encodePathSegment(folder)}/${encodePathSegment(file)}`
}

function altFromFile(file, label) {
  const base = path.basename(file, path.extname(file)).replace(/[-_]+/g, ' ').trim()
  return base ? `${label}: ${base}` : label
}

async function isTallImage(filePath, mtimeMs) {
  const cached = metaCache.get(filePath)
  if (cached && cached.mtimeMs === mtimeMs) return cached.tall

  let tall = false
  try {
    const meta = await sharp(filePath).metadata()
    tall = (meta.height || 0) > (meta.width || 0)
  } catch {
    tall = false
  }

  metaCache.set(filePath, { mtimeMs, tall })
  return tall
}

export async function scanGallery(root) {
  ensureFolders(root)
  const items = []

  for (const category of galleryFolders) {
    const dir = path.join(galleryRoot(root), category.folder)
    const files = fs
      .readdirSync(dir)
      .filter((file) => isMediaFile(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))

    for (const file of files) {
      const filePath = path.join(dir, file)
      const ext = path.extname(file).toLowerCase()
      const type = videoExtensions.has(ext) ? 'video' : 'image'
      const stat = fs.statSync(filePath)
      const tall = type === 'image' ? await isTallImage(filePath, stat.mtimeMs) : false

      items.push({
        src: publicUrl(category.folder, file),
        alt: altFromFile(file, category.label),
        category: category.id,
        type,
        tall,
      })
    }
  }

  return items
}

function isGalleryPath(file) {
  const normalized = file.replaceAll('\\', '/')
  return normalized.includes('/public/media/gallery/')
}

function gallerySignature(root) {
  const parts = []
  for (const category of galleryFolders) {
    const dir = path.join(galleryRoot(root), category.folder)
    if (!fs.existsSync(dir)) continue
    for (const file of fs.readdirSync(dir).filter((name) => isMediaFile(name)).sort()) {
      const stat = fs.statSync(path.join(dir, file))
      parts.push(`${category.folder}/${file}:${stat.size}:${stat.mtimeMs}`)
    }
  }
  return parts.join('|')
}

export function galleryPlugin() {
  let root = process.cwd()

  return {
    name: 'gallery-from-folders',
    configResolved(config) {
      root = config.root
      ensureFolders(root)
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    async load(id) {
      if (id !== RESOLVED_ID) return null
      const gallery = await scanGallery(root)
      return `export const gallery = ${JSON.stringify(gallery)}`
    },
    configureServer(server) {
      const dir = galleryRoot(root)
      ensureFolders(root)
      server.watcher.add(dir)

      const reloadGallery = () => {
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload', path: '*' })
      }

      const reload = (file) => {
        if (!isGalleryPath(file)) return
        reloadGallery()
      }

      server.watcher.on('add', reload)
      server.watcher.on('change', reload)
      server.watcher.on('unlink', reload)
      server.watcher.on('addDir', reload)
      server.watcher.on('unlinkDir', reload)
      server.watcher.on('error', () => {})

      let lastSeen = gallerySignature(root)
      let stable = lastSeen
      const timer = setInterval(() => {
        let next = ''
        try {
          next = gallerySignature(root)
        } catch {
          return
        }
        if (next !== lastSeen) {
          lastSeen = next
          return
        }
        if (next !== stable) {
          stable = next
          reloadGallery()
        }
      }, 1500)

      server.httpServer?.once('close', () => clearInterval(timer))
    },
  }
}
