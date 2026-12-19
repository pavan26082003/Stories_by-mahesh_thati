import { Play } from 'lucide-react'

export default function GalleryMedia({ item, className, video = false }) {
  if (item.type === 'video') {
    return (
      <span className="relative block h-full w-full">
        <video
          src={item.src}
          muted={!video}
          controls={video}
          playsInline
          preload="metadata"
          className={className}
        />
        {!video && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 text-white">
              <Play size={20} fill="currentColor" />
            </span>
          </span>
        )}
      </span>
    )
  }

  return (
    <img
      src={item.src}
      alt={item.alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
