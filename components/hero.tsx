import { ArrowRight, MessageCircle } from 'lucide-react'
import { ChatPreview } from '@/components/chat-preview'
import { CONTACT, externalLinkProps } from '@/lib/contact'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-overlay pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 size-[36rem] rounded-full bg-emerald-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-40 size-[30rem] rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-4 pt-16 pb-24 sm:px-6 md:pt-24 lg:grid-cols-2 lg:gap-12 lg:pb-32">
        <div className="flex flex-col items-start gap-6">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Built for Local Indian Businesses
          </span>

          <h1
            className="animate-fade-up text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '100ms' }}
          >
            Turn Every Click Into a <span className="text-gradient">WhatsApp Customer.</span>
          </h1>

          <p
            className="animate-fade-up max-w-xl text-base leading-relaxed text-pretty text-zinc-400 sm:text-lg"
            style={{ animationDelay: '200ms' }}
          >
            We build lightning-fast mobile landing pages with automated WhatsApp follow-ups for gyms, coaching
            centers, PGs, and local shops, so every visitor gets an instant reply and you never lose a lead again.
          </p>

          <div
            className="animate-fade-up flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: '300ms' }}
          >
            <a href={CONTACT.whatsappHref} {...externalLinkProps} className="btn-primary h-12 px-6 text-base">
              <MessageCircle className="size-5" aria-hidden="true" />
              Book a Free Demo
            </a>
            <a href="#how-it-works" className="btn-secondary h-12 px-6 text-base">
              See How It Works
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <p className="animate-fade-up text-sm text-zinc-500" style={{ animationDelay: '400ms' }}>
            Or call us directly at{' '}
            <a href={CONTACT.phoneHref} className="font-medium text-zinc-300 underline-offset-4 hover:underline">
              {CONTACT.phone}
            </a>
          </p>
        </div>

        <div className="animate-fade-up px-4 sm:px-8" style={{ animationDelay: '250ms' }}>
          <ChatPreview />
        </div>
      </div>
    </section>
  )
}
