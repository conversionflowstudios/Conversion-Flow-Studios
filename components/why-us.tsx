import { Headset, IndianRupee, Target, Timer } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const reasons = [
  { icon: IndianRupee, title: 'Affordable Local Pricing', description: 'Packages sized for small business budgets.' },
  { icon: Timer, title: 'Fast Delivery', description: 'Most projects go live within a week.' },
  { icon: Target, title: 'Conversion-Focused Design', description: 'Every section built to get the enquiry.' },
  { icon: Headset, title: 'Direct Support', description: 'Talk to the team that builds your page.' },
]

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-20 px-4 py-16 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <Reveal className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            Why local businesses <span className="text-gradient">trust us</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <li
                key={reason.title}
                className="flex items-start gap-4 bg-zinc-950 p-6 transition-colors duration-300 hover:bg-zinc-900"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <reason.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-semibold tracking-tight">{reason.title}</span>
                  <span className="text-sm leading-relaxed text-zinc-400">{reason.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
