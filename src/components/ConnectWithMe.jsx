import { Mail, Phone } from 'lucide-react'
import { site } from '../data/site'
import InstagramIcon from './InstagramIcon'

const links = [
  {
    href: site.instagramOwner,
    label: 'Mahesh',
    ariaLabel: `Instagram ${site.instagramOwnerHandle}`,
    icon: InstagramIcon,
    external: true,
  },
  {
    href: site.instagramStories,
    label: 'Stories',
    ariaLabel: `Instagram ${site.instagramStoriesHandle}`,
    icon: InstagramIcon,
    external: true,
  },
  {
    href: `mailto:${site.email}`,
    label: 'Email',
    ariaLabel: `Email ${site.email}`,
    icon: Mail,
  },
  {
    href: `tel:${site.phoneTel}`,
    label: 'Call',
    ariaLabel: `Call ${site.phoneDisplay}`,
    icon: Phone,
  },
]

export default function ConnectWithMe() {
  return (
    <div>
      <h2 className="text-lg font-semibold text-[var(--fg)]">Connect With Me</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {links.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.ariaLabel}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              aria-label={item.ariaLabel}
              className="flex w-[4.5rem] flex-col items-center gap-2"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--line)] text-[var(--fg)] transition hover:border-[var(--gold)] hover:text-[var(--gold)]">
                <Icon size={18} />
              </span>
              <span className="text-xs text-[var(--muted)]">{item.label}</span>
            </a>
          )
        })}
      </div>
      <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
        Follow my journey and see behind-the-scenes content
      </p>
    </div>
  )
}
