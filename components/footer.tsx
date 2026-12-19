import { Mail, MessageCircle, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import { CONTACT, externalLinkProps } from '@/lib/contact'

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#why-us', label: 'Why Us' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 pt-14 pb-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
              Fast mobile landing pages and WhatsApp automation for local Indian businesses.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold">Quick Links</h2>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold">Contact</h2>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href={CONTACT.emailHref}
                  className="flex items-center gap-2 text-sm break-all text-zinc-400 transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-foreground"
                >
                  <Phone className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
            <a
              href={CONTACT.whatsappHref}
              {...externalLinkProps}
              className="btn-secondary h-10 w-fit px-4 text-sm hover:border-emerald-500/40"
            >
              <MessageCircle className="size-4 text-emerald-400" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <p className="border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Conversion Flow Studios. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
