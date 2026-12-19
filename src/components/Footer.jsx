import { site, whatsappLink } from '../data/site'
import { useTheme } from '../context/theme-context'

export default function Footer() {
  const { theme } = useTheme()
  const logo = theme === 'dark' ? '/media/brand/logo-on-dark.png' : '/media/brand/logo-on-light.png'

  return (
    <footer className="border-t border-[var(--line)] px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <img src={logo} alt={site.brand} className="h-9 w-auto" />
        <div className="flex flex-wrap gap-5 text-sm text-[var(--muted)]">
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="hover:text-[var(--fg)]">
            WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-[var(--fg)]">
            Email
          </a>
          <a href="#work" className="hover:text-[var(--fg)]">
            Work
          </a>
        </div>
        <p className="text-sm text-[var(--muted)]">© 2026 {site.brand}</p>
      </div>
    </footer>
  )
}
