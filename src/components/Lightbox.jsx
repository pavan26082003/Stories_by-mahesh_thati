import { useEffect } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function Lightbox({ items, index, onClose, onChange, backLabel = 'Back' }) {
  const item = items[index]

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (event.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [index, items.length, onChange, onClose])

  if (!item) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-4" onClick={onClose}>
      <button
        type="button"
        className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-2 text-sm text-white"
        onClick={(event) => {
          event.stopPropagation()
          onClose()
        }}
        aria-label={backLabel}
      >
        <ArrowLeft size={16} />
        Back
      </button>
      <button
        type="button"
        className="absolute right-4 top-4 rounded-full border border-white/20 p-2 text-white"
        onClick={(event) => {
          event.stopPropagation()
          onClose()
        }}
        aria-label="Close image"
      >
        <X size={18} />
      </button>
      <button
        type="button"
        className="absolute left-3 rounded-full border border-white/20 p-2 text-white md:left-6"
        onClick={(event) => {
          event.stopPropagation()
          onChange((index - 1 + items.length) % items.length)
        }}
        aria-label="Previous image"
      >
        <ChevronLeft size={20} />
      </button>
      {item.type === 'video' ? (
        <video
          key={item.src}
          src={item.src}
          controls
          playsInline
          autoPlay
          className="max-h-[86vh] max-w-[92vw] rounded-xl"
          onClick={(event) => event.stopPropagation()}
        />
      ) : (
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[86vh] max-w-[92vw] rounded-xl object-contain"
          onClick={(event) => event.stopPropagation()}
        />
      )}
      <button
        type="button"
        className="absolute right-3 rounded-full border border-white/20 p-2 text-white md:right-6"
        onClick={(event) => {
          event.stopPropagation()
          onChange((index + 1) % items.length)
        }}
        aria-label="Next image"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  )
}
