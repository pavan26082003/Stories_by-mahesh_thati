import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { site, whatsappLink } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'

const kicker = `${site.location} · Photography · Film · Albums`

export default function Hero() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPlayback = () => {
      if (motionQuery.matches) {
        video.pause()
        return
      }
      video.play().catch(() => {})
    }

    syncPlayback()
    motionQuery.addEventListener('change', syncPlayback)
    return () => motionQuery.removeEventListener('change', syncPlayback)
  }, [])

  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/media/hero/hero-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/20" />
      <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />

      <div className="relative z-20 mx-auto flex min-h-screen max-w-6xl flex-col justify-end px-5 pb-24 pt-28 md:justify-center md:px-8 md:pb-16">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[var(--gold)]">
          {kicker}
        </p>
        <motion.h1
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display max-w-3xl text-5xl leading-[0.95] text-[#f7f1e8] md:text-7xl"
        >
          Stories that stay
          <span className="italic text-[var(--gold)]"> after the day ends.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-xl text-base leading-7 text-[#e6ddd0] md:text-lg"
        >
          Mahesh Thati photographs weddings, flies the aerial film, and designs the album —
          one studio for the pictures, the motion, and the book you keep.
        </motion.p>
        <motion.div
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-medium text-[#16110c]"
          >
            <WhatsAppIcon size={16} />
            Book on WhatsApp
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm text-white"
          >
            View the work
            <ArrowDown size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
