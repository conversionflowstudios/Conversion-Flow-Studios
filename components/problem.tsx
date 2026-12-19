import { LayoutGrid, MessageSquareOff, Turtle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const problems = [
  {
    icon: Turtle,
    title: 'Slow on Mobile',
    description:
      'Most of your customers browse on phones with patchy 4G. If your page takes more than 3 seconds to load, over half of them leave before seeing your offer.',
  },
  {
    icon: LayoutGrid,
    title: 'Confusing Layouts',
    description:
      'Cluttered menus, tiny text, and no clear next step. Visitors can’t find your fees, timings, or location, so they call your competitor instead.',
  },
  {
    icon: MessageSquareOff,
    title: 'Missed WhatsApp Leads',
    description:
      'Enquiries arrive at 10 PM and get answered the next afternoon. By then, that student, member, or tenant has already signed up somewhere else.',
  },
]

export function Problem() {
  return (
    <section className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          eyebrow="The Problem"
          title={
            <>
              Why most local websites <span className="text-gradient">quietly fail</span>
            </>
          }
          description="You already pay for ads, flyers, and Google listings. But a weak website leaks those customers before they ever reach you."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {problems.map((problem, index) => (
            <Reveal key={problem.title} delay={index * 120}>
              <article className="glass-card flex h-full flex-col gap-4 p-6">
                <span className="flex size-12 items-center justify-center rounded-xl border border-red-400/20 bg-red-400/10 text-red-300 shadow-lg shadow-red-500/10">
                  <problem.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{problem.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{problem.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
