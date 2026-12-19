import { site } from '../data/site'
import { useTheme } from '../context/theme-context'
import ConnectWithMe from './ConnectWithMe'

export default function Footer() {
  const { theme } = useTheme()
  const logo = theme === 'dark' ? '/media/brand/logo-on-dark.png' : '/media/brand/logo-on-light.png'

  return (
    <footer className="border-t border-[var(--line)] px-5 py-12 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <img src={logo} alt={site.brand} className="h-9 w-auto" />
          <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
            Photography, film, and album design from Hyderabad.
          </p>
        </div>
        <ConnectWithMe />
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm text-[var(--muted)]">© 2026 {site.brand}</p>
    </footer>
  )
}
