import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, site, whatsappLink } from '../data/site'
import { useTheme } from '../context/theme-context'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const overHero = !scrolled && !open
  const logo = overHero || theme === 'dark' ? '/media/brand/logo-on-dark.png' : '/media/brand/logo-on-light.png'
  const navTone = overHero ? 'text-white/80 hover:text-white' : 'text-[var(--muted)] hover:text-[var(--fg)]'
  const iconTone = overHero ? 'border-white/30 text-white' : 'border-[var(--line)] text-[var(--fg)]'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        open
          ? 'bg-[var(--bg)] border-b border-[var(--line)]'
          : scrolled
            ? 'bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--line)]'
            : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt={site.brand} className="h-8 w-auto md:h-10" />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition ${navTone}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className={`rounded-full border p-2 transition hover:border-[var(--gold)] ${iconTone}`}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-medium text-[#16110c] md:inline-flex"
          >
            WhatsApp
          </a>
          <button
            type="button"
            className={`rounded-full border p-2 md:hidden ${iconTone}`}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--line)] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 text-base text-[var(--fg)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex justify-center rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-medium text-[#16110c]"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
