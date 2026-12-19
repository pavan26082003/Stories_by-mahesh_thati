import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import DjiDrone from './DjiDrone'

export default function DroneFlight({ text, anchorRef, onDelivered }) {
  const reduceMotion = useReducedMotion()
  const droneRef = useRef(null)
  const bannerRef = useRef(null)
  const [pose, setPose] = useState(null)
  const [rope, setRope] = useState(56)
  const [phase, setPhase] = useState('idle')
  const [bannerWidth, setBannerWidth] = useState(280)

  useEffect(() => {
    if (reduceMotion) {
      onDelivered()
      return undefined
    }

    let cancelled = false
    const timers = []
    const wait = (ms) =>
      new Promise((resolve) => {
        timers.push(setTimeout(resolve, ms))
      })

    const measure = () => {
      const anchor = anchorRef?.current
      const hero = anchor?.closest('#top')
      if (!anchor || !hero) return null
      const a = anchor.getBoundingClientRect()
      const h = hero.getBoundingClientRect()
      return {
        heroWidth: h.width,
        x: a.left - h.left + a.width / 2,
        y: a.top - h.top,
        width: Math.min(a.width, h.width - 32),
      }
    }

    const run = async () => {
      await wait(320)
      if (cancelled) return
      const target = measure()
      if (!target) {
        onDelivered()
        return
      }

      const flightRope = 48
      const flightY = 64

      setBannerWidth(target.width)
      setRope(flightRope)
      setPhase('fly')
      setPose({ x: -140, y: flightY, rotate: -7 })
      await wait(50)
      if (cancelled) return

      setPose({ x: Math.min(target.heroWidth * 0.58, target.heroWidth - 90), y: flightY + 8, rotate: 3 })
      await wait(2300)
      if (cancelled) return

      setPose({ x: target.x, y: flightY, rotate: 0 })
      await wait(1500)
      if (cancelled) return

      const liveDrone = droneRef.current?.getBoundingClientRect().height || 92
      const dropRope = Math.max(36, target.y - flightY - liveDrone - 10)
      setPhase('drop')
      setRope(dropRope)
      await wait(950)
      if (cancelled) return

      const landed = bannerRef.current?.getBoundingClientRect()
      const anchor = anchorRef.current?.getBoundingClientRect()
      if (landed && anchor && Math.abs(landed.top - anchor.top) > 18) {
        setRope(Math.max(36, dropRope + (anchor.top - landed.top)))
        await wait(280)
        if (cancelled) return
      }

      setPhase('release')
      onDelivered()
      await wait(320)
      if (cancelled) return

      setPhase('exit')
      setRope(flightRope)
      setPose({ x: target.heroWidth + 160, y: 62, rotate: 8 })
      await wait(1700)
      if (cancelled) return
      setPhase('done')
    }

    run().catch(() => {
      if (!cancelled) onDelivered()
    })

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [anchorRef, onDelivered, reduceMotion])

  if (reduceMotion || phase === 'done' || !pose) return null

  const carrying = phase === 'fly' || phase === 'drop' || phase === 'release'

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-30"
      initial={false}
      animate={{ x: pose.x, y: pose.y, rotate: pose.rotate }}
      transition={{
        duration: phase === 'fly' ? 2.15 : phase === 'exit' ? 1.6 : 1.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="relative -translate-x-1/2">
        <div ref={droneRef}>
          <DjiDrone className="dji-drone mx-auto block h-auto w-[148px] md:w-[188px]" />
        </div>
        {carrying && (
          <div className="rope-rig mx-auto flex flex-col items-center" style={{ width: bannerWidth }}>
            <span className="rope-hook" />
            <motion.span
              className="rope-line"
              animate={{ height: rope }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
            <motion.p
              ref={bannerRef}
              className="rope-banner text-center text-xs uppercase tracking-[0.28em] text-[#e4c48a] md:tracking-[0.35em]"
              animate={{ opacity: phase === 'release' ? 0 : 1 }}
              transition={{ duration: 0.25 }}
            >
              {text}
            </motion.p>
          </div>
        )}
      </div>
    </motion.div>
  )
}
