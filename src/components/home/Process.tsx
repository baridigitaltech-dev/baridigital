import { motion, useReducedMotion } from 'framer-motion'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerGrid, StaggerItem } from '@/components/ui/StaggerGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { processSteps } from '@/data/site'
import { duration, easeOutExpo } from '@/lib/motion'

export function Process() {
  const reduce = useReducedMotion()

  return (
    <section className="section-shell bg-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Our Working Process"
            title="A Clear Path From Idea to Launch"
            description="Four focused stages that keep projects transparent, collaborative, and delivery-ready."
          />
        </AnimatedSection>

        <div className="relative">
          <motion.div
            className="pointer-events-none absolute left-[8%] right-[8%] top-11 hidden h-px origin-left bg-gradient-to-r from-electric via-purple to-cyan opacity-70 md:block"
            aria-hidden
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={reduce ? undefined : { scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: duration.slower, ease: easeOutExpo, delay: 0.15 }}
          />

          <StaggerGrid className="relative grid gap-6 md:grid-cols-4">
            {processSteps.map((step) => (
              <StaggerItem key={step.step}>
                <div className="panel-futuristic relative h-full rounded-2xl p-6">
                  <span className="btn-theme-primary relative z-10 flex h-11 w-11 items-center justify-center rounded-full font-mono text-sm font-bold">
                    {String(step.step).padStart(2, '0')}
                  </span>
                  <p className="mt-5 font-mono-label text-[0.58rem] text-cyan/80">Stage {step.step}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-text">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  )
}
