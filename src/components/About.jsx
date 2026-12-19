import { useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data/site'

export default function About() {
  const [colored, setColored] = useState(false)

  return (
    <section id="about" className="bg-[var(--bg-elev)] py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:px-8">
        <motion.div
          initial={{ opacity: 1, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="overflow-hidden rounded-[2rem]"
        >
          <button
            type="button"
            className="owner-portrait group relative block w-full overflow-hidden rounded-[2rem] text-left"
            aria-label="Mahesh Thati portrait. Hover to see the color photo."
            aria-pressed={colored}
            onClick={() => {
              if (window.matchMedia('(hover: none)').matches) {
                setColored((value) => !value)
              }
            }}
          >
            <img
              src="/media/brand/owner.webp"
              alt="Mahesh Thati"
              className="aspect-square w-full object-cover"
              loading="lazy"
            />
            <img
              src="/media/brand/owner-color.webp"
              alt=""
              aria-hidden="true"
              className={`owner-color absolute inset-0 h-full w-full object-cover ${colored ? 'is-visible' : ''}`}
            />
          </button>
        </motion.div>
        <motion.div
          initial={{ opacity: 1, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">The photographer</p>
          <h2 className="font-display mt-3 text-4xl md:text-5xl">Mahesh Thati</h2>
          <p className="mt-5 leading-8 text-[var(--muted)]">
            Drone pilot, photographer, videographer, and album designer based in {site.location}.
            He works close to the couple — watching for the glance, the ritual, the quiet after
            the noise — then builds the film and the album around those frames.
          </p>
          <p className="mt-4 leading-8 text-[var(--muted)]">
            From pre-wedding evenings to the wedding day and the first birthday after, the work
            is made to be lived with: sharp, warm, and easy to reach when you are ready to book.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
            {['Drone pilot', 'Photographer', 'Videographer', 'Album designer'].map((role) => (
              <div key={role} className="rounded-2xl border border-[var(--line)] px-4 py-3">
                {role}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
