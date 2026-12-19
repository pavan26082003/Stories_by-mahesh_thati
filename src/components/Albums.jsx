import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { albums } from '../data/site'
import Lightbox from './Lightbox'

export default function Albums() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState(null)
  const touchX = useRef(null)
  const album = albums[index]

  const go = (step) => {
    setDirection(step)
    setIndex((current) => (current + step + albums.length) % albums.length)
  }

  useEffect(() => {
    if (paused || active !== null) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => go(1), 4500)
    return () => window.clearInterval(timer)
  }, [paused, active, index])

  return (
    <section id="albums" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Album design</p>
      <h2 className="font-display mt-3 max-w-2xl text-4xl md:text-5xl">The wedding, bound to keep.</h2>
      <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
        After the shoot, Mahesh designs the album himself — pacing, spreads, and print so the story
        reads like a book, not a folder of files.
      </p>

      <div
        className="relative mt-10 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(event) => {
          touchX.current = event.changedTouches[0].clientX
        }}
        onTouchEnd={(event) => {
          if (touchX.current === null) return
          const delta = event.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(delta) < 40) return
          go(delta < 0 ? 1 : -1)
        }}
      >
        <button
          type="button"
          className="relative block aspect-[4/3] w-full md:aspect-[16/9]"
          onClick={() => setActive(index)}
          aria-label={`View ${album.title}`}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={album.src}
              src={album.src}
              alt={album.alt}
              custom={direction}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="absolute inset-0 h-full w-full object-contain p-4 md:p-8"
            />
          </AnimatePresence>
        </button>

        <div className="flex items-center justify-between gap-4 border-t border-[var(--line)] px-4 py-4 md:px-6">
          <button
            type="button"
            onClick={() => go(-1)}
            className="rounded-full border border-[var(--line)] p-2 text-[var(--fg)]"
            aria-label="Previous album image"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="text-center">
            <p className="text-sm text-[var(--fg)]">{album.title}</p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {index + 1} / {albums.length}
            </p>
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            className="rounded-full border border-[var(--line)] p-2 text-[var(--fg)]"
            aria-label="Next album image"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex justify-center gap-2 pb-5">
          {albums.map((item, itemIndex) => (
            <button
              key={item.src}
              type="button"
              aria-label={`Show ${item.title}`}
              aria-current={itemIndex === index ? 'true' : undefined}
              onClick={() => {
                setDirection(itemIndex > index ? 1 : -1)
                setIndex(itemIndex)
              }}
              className={`h-2 rounded-full transition-all ${
                itemIndex === index ? 'w-6 bg-[var(--gold)]' : 'w-2 bg-[var(--line)]'
              }`}
            />
          ))}
        </div>
      </div>

      {active !== null && (
        <Lightbox
          items={albums}
          index={active}
          onClose={() => setActive(null)}
          onChange={setActive}
          backLabel="Back to albums"
        />
      )}
    </section>
  )
}
