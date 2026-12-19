import { MessageCircle, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import { CONTACT, externalLinkProps } from '@/lib/contact'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#why-us', label: 'Why Us' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur-xl">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" aria-label="Conversion Flow Studios home">
          <Logo />
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-foreground">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={CONTACT.phoneHref}
            className="btn-secondary size-9 lg:h-9 lg:w-auto lg:px-3"
            aria-label={`Call ${CONTACT.phone}`}
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden text-sm lg:inline">{CONTACT.phone}</span>
          </a>
          <a href={CONTACT.whatsappHref} {...externalLinkProps} className="btn-primary h-9 px-4 text-sm">
            <MessageCircle className="size-4" aria-hidden="true" />
            Book Demo
          </a>
        </div>
      </nav>
    </header>
  )
}
