import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const steps = [
  {
    number: '01',
    title: 'Share Your Business',
    description: 'Tell us about your services, pricing, and customers on a quick WhatsApp chat or call.',
  },
  {
    number: '02',
    title: 'We Build & Automate',
    description: 'We design your landing page and set up WhatsApp auto-replies tailored to your enquiries.',
  },
  {
    number: '03',
    title: 'Launch & Get Leads',
    description: 'Your page goes live on your domain and new enquiries start landing directly on WhatsApp.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <SectionHeading
          eyebrow="How It Works"
          title={
            <>
              From first chat to <span className="text-gradient">first lead</span> in three steps
            </>
          }
        />
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-emerald-500/60 via-teal-400/60 to-cyan-500/60 md:block"
          />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <li key={step.number}>
              <Reveal delay={index * 150} className="flex flex-col items-center gap-4 text-center">
                <span className="relative flex size-14 items-center justify-center rounded-2xl border border-emerald-400/40 bg-zinc-950 text-lg font-bold text-gradient shadow-lg shadow-emerald-500/30">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-zinc-400">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
