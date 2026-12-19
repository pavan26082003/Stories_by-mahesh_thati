import { Mail, MapPin, Phone } from 'lucide-react'
import { site, whatsappLink } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--bg-elev)]">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-72">
            <img
              src="/media/hero/golden-hour.webp"
              alt="Golden hour couple portrait"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-8 md:p-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Book a date</p>
            <h2 className="font-display mt-3 text-4xl md:text-5xl">Tell Mahesh the story.</h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              Share the date, venue, and what you want covered. WhatsApp is the fastest way to reach him.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <a href={`tel:${site.phoneTel}`} className="flex items-center gap-3 hover:text-[var(--gold)]">
                <Phone size={18} className="text-[var(--gold)]" />
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-[var(--gold)]">
                <Mail size={18} className="text-[var(--gold)]" />
                {site.email}
              </a>
              <p className="flex items-center gap-3 text-[var(--muted)]">
                <MapPin size={18} className="text-[var(--gold)]" />
                {site.location}
              </p>
            </div>
            <a
              href={whatsappLink('Hi Mahesh, I would like to check availability for a shoot.')}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-medium text-[#16110c]"
            >
              <WhatsAppIcon size={16} />
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
