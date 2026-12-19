import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Images } from 'lucide-react'
import { gallery } from 'virtual:gallery'
import { filters } from '../data/site'
import GalleryMedia from './GalleryMedia'
import GalleryPopup from './GalleryPopup'
import Lightbox from './Lightbox'

const PAGE_SIZE = 6

export default function Work() {
  const [filter, setFilter] = useState('all')
  const [popupOpen, setPopupOpen] = useState(false)
  const [popupFilter, setPopupFilter] = useState('all')
  const [active, setActive] = useState(null)
  const [viewerSource, setViewerSource] = useState(null)
  const popupOpenRef = useRef(false)
  const activeRef = useRef(null)
  const pushedRef = useRef(0)

  const items = useMemo(
    () => (filter === 'all' ? gallery : gallery.filter((item) => item.category === filter)),
    [filter],
  )
  const popupItems = useMemo(
    () => (popupFilter === 'all' ? gallery : gallery.filter((item) => item.category === popupFilter)),
    [popupFilter],
  )
  const previewItems = items.slice(0, PAGE_SIZE)
  const viewerItems = viewerSource === 'popup' ? popupItems : previewItems

  useEffect(() => {
    popupOpenRef.current = popupOpen
    activeRef.current = active
  }, [popupOpen, active])

  useEffect(() => {
    if (window.history.state?.mtGallery) {
      window.history.replaceState(null, '')
    }

    const onPop = () => {
      if (activeRef.current === null && !popupOpenRef.current) return
      pushedRef.current = Math.max(0, pushedRef.current - 1)
      if (activeRef.current !== null) {
        setActive(null)
        setViewerSource(null)
        return
      }
      setPopupOpen(false)
    }

    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const pushLayer = (layer) => {
    window.history.pushState({ mtGallery: layer }, '')
    pushedRef.current += 1
  }

  const requestBack = useCallback(() => {
    if (pushedRef.current > 0) {
      window.history.back()
      return
    }
    setActive(null)
    setViewerSource(null)
    setPopupOpen(false)
  }, [])

  const selectFilter = (id) => {
    setFilter(id)
    setActive(null)
    setViewerSource(null)
  }

  const openPopup = () => {
    setPopupFilter(filter)
    setPopupOpen(true)
    setActive(null)
    setViewerSource(null)
    pushLayer('popup')
  }

  const openPreviewImage = (index) => {
    setViewerSource('page')
    setActive(index)
    pushLayer('page-image')
  }

  const openPopupImage = (index) => {
    setViewerSource('popup')
    setActive(index)
    pushLayer('popup-image')
  }

  const changePopupFilter = (id) => {
    setPopupFilter(id)
    setActive(null)
    setViewerSource(null)
  }

  return (
    <section id="work" className="bg-[var(--bg-elev)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Selected work</p>
        <h2 className="font-display mt-3 max-w-xl text-4xl md:text-5xl">Frames from real celebrations.</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectFilter(item.id)}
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

        {previewItems.length === 0 ? (
          <p className="mt-10 text-sm text-[var(--muted)]">Frames for this category will appear here.</p>
        ) : (
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previewItems.map((item, index) => (
            <motion.button
              key={item.src}
              type="button"
              initial={{ opacity: 1, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 6) * 0.04 }}
              onClick={() => openPreviewImage(index)}
              className="block w-full overflow-hidden rounded-2xl"
            >
              <GalleryMedia
                item={item}
                className={`w-full object-cover transition duration-700 hover:scale-[1.03] ${
                  item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              />
            </motion.button>
          ))}
        </div>
        )}

        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-sm text-[var(--muted)]">
            Showing {previewItems.length} of {items.length}
          </p>
          <button
            type="button"
            onClick={openPopup}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-medium text-[#16110c]"
          >
            View more images
            <Images size={16} />
          </button>
        </div>
      </div>

      {popupOpen && (
        <GalleryPopup
          filter={popupFilter}
          items={popupItems}
          onFilter={changePopupFilter}
          onOpen={openPopupImage}
          onBack={requestBack}
          escapeEnabled={active === null}
        />
      )}

      {active !== null && (
        <Lightbox
          items={viewerItems}
          index={active}
          onClose={requestBack}
          onChange={setActive}
          backLabel={viewerSource === 'popup' ? 'Back to gallery' : 'Back to work'}
        />
      )}
    </section>
  )
}
