import { useEffect } from 'react'
import { ArrowLeft, X } from 'lucide-react'
import { filters } from '../data/site'
import GalleryMedia from './GalleryMedia'

export default function GalleryPopup({ filter, items, onFilter, onOpen, onBack, escapeEnabled = true }) {
  useEffect(() => {
    const onKey = (event) => {
      if (escapeEnabled && event.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [escapeEnabled, onBack])

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-[var(--bg)]">
      <div className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]/95 px-5 py-4 backdrop-blur-md md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-2 text-sm text-[var(--fg)]"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <p className="text-sm text-[var(--muted)]">{items.length} frames</p>
          <button
            type="button"
            onClick={onBack}
            className="rounded-full border border-[var(--line)] p-2 text-[var(--fg)]"
            aria-label="Close gallery"
          >
            <X size={16} />
          </button>
        </div>
        <div className="mx-auto mt-4 flex max-w-6xl flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onFilter(item.id)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                filter === item.id
                  ? 'bg-[var(--gold)] text-[#16110c]'
                  : 'border border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="mx-auto max-w-6xl px-5 py-10 text-sm text-[var(--muted)] md:px-8">
          Frames for this category will appear here.
        </p>
      ) : (
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-6 sm:grid-cols-3 md:grid-cols-4 md:px-8">
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => onOpen(index)}
            className="overflow-hidden rounded-2xl"
          >
            <GalleryMedia
              item={item}
              className="aspect-[4/5] w-full object-cover transition duration-500 hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      )}
    </div>
  )
}
