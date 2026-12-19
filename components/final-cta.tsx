import { Mail, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { CONTACT, externalLinkProps } from '@/lib/contact'

export function FinalCta() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-white/[0.03] px-6 py-14 text-center shadow-2xl shadow-emerald-500/10 backdrop-blur-md sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-32 size-80 rounded-full bg-cyan-500/15 blur-3xl"
          />
          <div className="relative flex flex-col items-center gap-6">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              Ready to get more customers on <span className="text-gradient">WhatsApp?</span>
            </h2>
            <p className="max-w-xl leading-relaxed text-pretty text-zinc-400">
              Book a free demo and we&apos;ll show you exactly how your new page and auto-replies will work for your
              business. No commitment, no jargon.
            </p>
            <a href={CONTACT.whatsappHref} {...externalLinkProps} className="btn-primary h-12 px-7 text-base">
              <MessageCircle className="size-5" aria-hidden="true" />
              Book a Free Demo on WhatsApp
            </a>
            <div className="flex flex-col items-center gap-3 text-sm text-zinc-400 sm:flex-row sm:gap-6">
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Phone className="size-4 text-emerald-400" aria-hidden="true" />
                {CONTACT.phone}
              </a>
              <a href={CONTACT.emailHref} className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Mail className="size-4 text-emerald-400" aria-hidden="true" />
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
