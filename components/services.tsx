import { Bot, Check, Rocket, Smartphone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const services = [
  {
    icon: Smartphone,
    title: 'Mobile-First Landing Pages',
    description: 'Fast, sleek pages designed for phone screens first, so your offer is clear in a single scroll.',
    points: ['Loads in under 2 seconds', 'Clear pricing and timings', 'One-tap call and WhatsApp'],
  },
  {
    icon: Bot,
    title: 'WhatsApp Automation',
    description: 'Instant chat buttons and smart auto-replies that answer common questions and book visits 24/7.',
    points: ['Instant lead notifications', 'Pre-filled enquiry messages', 'Automatic follow-ups'],
  },
  {
    icon: Rocket,
    title: 'Zero-Hassle Setup',
    description: 'We design it, connect it to your domain, and take it live in days. No tech knowledge needed.',
    points: ['Domain and hosting handled', 'Edits on request', 'Live in days, not months'],
  },
]

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-20 px-4 py-24 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          eyebrow="What We Deliver"
          title={
            <>
              Everything you need to <span className="text-gradient">capture & convert</span>
            </>
          }
          description="One simple package that turns your online presence into a lead machine that works while you sleep."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 120}>
              <article className="glass-card group flex h-full flex-col gap-5 p-7 hover:shadow-2xl hover:shadow-emerald-500/10">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-emerald-300 ring-1 ring-emerald-400/30 transition-shadow duration-300 group-hover:shadow-lg group-hover:shadow-emerald-500/30">
                  <service.icon className="size-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{service.description}</p>
                </div>
                <ul className="mt-auto flex flex-col gap-2.5 border-t border-white/10 pt-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-sm text-zinc-300">
                      <Check className="size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
