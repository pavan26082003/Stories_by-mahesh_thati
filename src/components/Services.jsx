import { useState } from 'react'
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
  const [openId, setOpenId] = useState(null)

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">What I do</p>
      <h2 className="font-display mt-3 max-w-2xl text-4xl md:text-5xl">Four crafts, one story.</h2>
      <div className="gold-line mt-8" />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = icons[service.id]
          const revealed = openId === service.id
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              tabIndex={0}
              onClick={() => {
                if (window.matchMedia('(hover: none)').matches) {
                  setOpenId((current) => (current === service.id ? null : service.id))
                }
              }}
              className={`group relative min-h-[240px] overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] p-6 outline-none md:p-8 ${
                revealed ? 'is-revealed' : ''
              }`}
            >
              <img
                src={service.image}
                alt=""
                aria-hidden="true"
                className="service-photo absolute inset-0 h-full w-full object-cover"
              />
              <div className="service-photo-shade absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/25" />
              <div className="relative z-10">
                <div className="mb-5 inline-flex rounded-2xl bg-[var(--gold-soft)] p-3 text-[var(--gold)]">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-3xl transition-colors duration-500 group-hover:text-[#f7f1e8] group-focus-visible:text-[#f7f1e8] group-[.is-revealed]:text-[#f7f1e8]">
                  {service.title}
                </h3>
                <p className="mt-3 leading-7 text-[var(--muted)] transition-colors duration-500 group-hover:text-[#e6ddd0] group-focus-visible:text-[#e6ddd0] group-[.is-revealed]:text-[#e6ddd0]">
                  {service.copy}
                </p>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
