import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { Navbar } from '@/components/navbar'
import { Problem } from '@/components/problem'
import { Services } from '@/components/services'
import { WhyUs } from '@/components/why-us'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <HowItWorks />
        <WhyUs />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
