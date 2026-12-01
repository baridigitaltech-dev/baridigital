import { ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'

export function CTA() {
  return (
    <section className="bg-bg py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <div className="panel-futuristic scan-sheen relative overflow-hidden rounded-[1.75rem] px-8 py-16 text-center md:px-16">
            <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-35" />
            <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-electric/30 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-[15%] h-40 w-40 rounded-full bg-purple/25 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

            <div className="relative">
              <p className="font-mono-label text-[0.68rem] text-purple">
                <span className="opacity-60">//</span> Let&apos;s Collaborate
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-text md:text-4xl">
                Have an Idea? Let&apos;s Build Something{' '}
                <span className="brand-gradient-text">Amazing.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-text-muted">
                Tell us about your project. Let&apos;s explore how technology can help your business grow.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to="/quote" variant="primary" size="lg">
                  Start a Project
                  <ArrowRight size={18} />
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  Contact Our Team
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
