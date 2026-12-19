import { motion } from 'framer-motion'
import { Aperture, BookImage, Clapperboard, Plane } from 'lucide-react'
import { services } from '../data/site'

const icons = {
  photo: Aperture,
  video: Clapperboard,
  drone: Plane,
  album: BookImage,
}

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">What I do</p>
      <h2 className="font-display mt-3 max-w-2xl text-4xl md:text-5xl">Four crafts, one story.</h2>
      <div className="gold-line mt-8" />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = icons[service.id]
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-6 md:p-8"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-[var(--gold-soft)] p-3 text-[var(--gold)]">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-3xl">{service.title}</h3>
              <p className="mt-3 leading-7 text-[var(--muted)]">{service.copy}</p>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
