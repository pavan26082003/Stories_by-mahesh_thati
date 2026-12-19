import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function findFile(dir, name) {
  if (!fs.existsSync(dir)) {
    throw new Error(`Missing folder: ${dir}`)
  }
  const match = fs.readdirSync(dir).find((file) => file.toLowerCase() === name.toLowerCase())
  if (!match) {
    throw new Error(`Missing file ${name} in ${dir}`)
  }
  return path.join(dir, match)
}

async function writeWebp(src, dest, width, quality = 76) {
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  await sharp(src)
    .rotate()
    .resize({ width, height: width, fit: 'inside', withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(dest)
  const { size } = fs.statSync(dest)
  console.log(`${path.relative(root, dest)}  ${(size / 1024).toFixed(0)} KB`)
}

async function writePng(src, dest, width, trim = false) {
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  let image = sharp(src)
  if (trim) image = image.trim({ threshold: 8 })
  await image
    .resize({ width, height: width, fit: 'inside', withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(dest)
  const { size } = fs.statSync(dest)
  console.log(`${path.relative(root, dest)}  ${(size / 1024).toFixed(0)} KB`)
}

const brandDir = path.join(root, '_originals', 'public-brand', 'media', 'brand')
const preDir = path.join(root, '_originals', 'prewedding', '01 PRE WEDDING')
const engDir = path.join(root, '_originals', 'engagement', '02 ENGAGEMENT')
const wedDir = path.join(root, '_originals', 'wedding', '04 WEDDING')
const bdayDir = path.join(root, '_originals', 'birthday')
const media = path.join(root, 'public', 'media')

const jobs = [
  () => writePng(findFile(brandDir, 'stories-logo.png'), path.join(media, 'brand', 'logo-on-dark.png'), 640, true),
  () => writePng(findFile(brandDir, 'stories-logo-black.png'), path.join(media, 'brand', 'logo-on-light.png'), 640, true),
  () => writePng(findFile(brandDir, 'untitled-1.png'), path.join(media, 'brand', 'mark-on-dark.png'), 256),
  () => writePng(findFile(brandDir, 'untitled-2.png'), path.join(media, 'brand', 'mark-on-light.png'), 256),
  () => writePng(findFile(brandDir, 'untitled-1.png'), path.join(root, 'public', 'favicon.png'), 64),
  () => writeWebp(findFile(brandDir, 'owner-01.jpg'), path.join(media, 'brand', 'owner.webp'), 1200, 80),
  () => writeWebp(findFile(brandDir, 'owner-02.jpg'), path.join(media, 'brand', 'owner-color.webp'), 1200, 80),

  () => writeWebp(findFile(preDir, '25.JPG'), path.join(media, 'hero', 'night-temple.webp'), 1920, 78),
  () => writeWebp(findFile(preDir, '18.jpg'), path.join(media, 'hero', 'golden-hour.webp'), 1920, 78),
  () => writeWebp(findFile(engDir, '05.JPG'), path.join(media, 'hero', 'sunset-temple.webp'), 1920, 78),

  ...[
    ['10.JPG', '10.webp'],
    ['13.jpg', '13.webp'],
    ['18.jpg', '18.webp'],
    ['20.JPG', '20.webp'],
    ['21.JPG', '21.webp'],
    ['24.JPG', '24.webp'],
    ['25.JPG', '25.webp'],
    ['27.jpg', '27.webp'],
    ['30.jpg', '30.webp'],
    ['35.jpg', '35.webp'],
    ['36.jpg', '36.webp'],
    ['40.jpg', '40.webp'],
    ['42.jpg', '42.webp'],
  ].map(([src, dest]) => () => writeWebp(findFile(preDir, src), path.join(media, 'gallery', 'pre-wedding', dest), 1400)),

  ...[
    ['05.JPG', '05.webp'],
    ['07.JPG', '07.webp'],
    ['09.JPG', '09.webp'],
    ['10.jpg', '10.webp'],
    ['11.jpg', '11.webp'],
    ['13.jpg', '13.webp'],
    ['15.jpg', '15.webp'],
    ['16.jpg', '16.webp'],
    ['17.jpg', '17.webp'],
    ['20.jpg', '20.webp'],
    ['21.jpg', '21.webp'],
    ['22.jpg', '22.webp'],
    ['24.JPG', '24.webp'],
    ['26.JPG', '26.webp'],
    ['28.JPG', '28.webp'],
  ].map(([src, dest]) => () => writeWebp(findFile(engDir, src), path.join(media, 'gallery', 'engagement', dest), 1400)),

  ...[
    ['02 (2).jpg', '02.webp'],
    ['05.jpg', '05.webp'],
    ['06.jpg', '06.webp'],
    ['07.jpg', '07.webp'],
    ['10.jpg', '10.webp'],
    ['11.jpg', '11.webp'],
    ['12.jpg', '12.webp'],
    ['13.jpg', '13.webp'],
    ['14.JPG', '14.webp'],
    ['15.JPG', '15.webp'],
    ['16.JPG', '16.webp'],
    ['17.jpg', '17.webp'],
    ['18.jpg', '18.webp'],
    ['19.jpg', '19.webp'],
    ['20.jpg', '20.webp'],
    ['22.jpg', '22.webp'],
  ].map(([src, dest]) => () => writeWebp(findFile(wedDir, src), path.join(media, 'gallery', 'wedding', dest), 1400)),

  ...[
    ['JAG07417.jpg', 'family.webp'],
    ['JAG07804.jpg', 'one.webp'],
    ['JAG07983.jpg', 'bike.webp'],
    ['JAG08256.jpg', 'piano.webp'],
  ].map(([src, dest]) => () => writeWebp(findFile(bdayDir, src), path.join(media, 'gallery', 'pre-birthday-shoot', dest), 1400)),

  () => writeWebp(findFile(engDir, '01.jpg'), path.join(media, 'albums', 'engagement-spread.webp'), 1600, 78),
  () => writeWebp(findFile(engDir, '04.jpg'), path.join(media, 'albums', 'engagement-layout.webp'), 1600, 78),
  () => writeWebp(findFile(preDir, '08.jpg'), path.join(media, 'albums', 'prewedding-spread.webp'), 1600, 78),
  () => writeWebp(findFile(preDir, '09.jpg'), path.join(media, 'albums', 'prewedding-jeep.webp'), 1600, 78),
  () => writeWebp(findFile(wedDir, '01.jpg'), path.join(media, 'albums', 'wedding-spread.webp'), 1600, 78),
  () => writeWebp(findFile(wedDir, '04.jpg'), path.join(media, 'albums', 'wedding-ritual.webp'), 1600, 78),
]

for (const job of jobs) {
  await job()
}

console.log(`Optimized ${jobs.length} files into public/media`)
