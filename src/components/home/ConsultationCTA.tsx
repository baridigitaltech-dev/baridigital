import { motion, useReducedMotion } from 'framer-motion'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SoftFloat } from '@/components/ui/SoftFloat'
import { CalendlyButton, CalendlyFallbackLink } from '@/components/calendly/CalendlyButton'
import { duration, easeOutExpo } from '@/lib/motion'

export function ConsultationCTA() {
  const reduce = useReducedMotion()

  return (
    <section className="section-shell bg-bg py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection variant="fadeScale">
          <div className="panel-futuristic relative overflow-hidden rounded-2xl px-5 py-10 sm:rounded-[1.75rem] sm:px-8 sm:py-12 md:px-12 md:py-14">
            <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-30" />
            <SoftFloat className="pointer-events-none absolute -left-10 top-0" y={12} duration={5.5}>
              <div className="h-32 w-32 rounded-full bg-electric/25 blur-3xl sm:h-40 sm:w-40" />
            </SoftFloat>
            <SoftFloat
              className="pointer-events-none absolute -right-8 bottom-0"
              y={10}
              duration={6.2}
              delay={0.3}
            >
              <div className="h-36 w-36 rounded-full bg-purple/20 blur-3xl" />
            </SoftFloat>
            <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan/55 to-transparent sm:inset-x-10" />

            <div className="relative mx-auto max-w-3xl text-center">
              <motion.p
                className="font-mono-label text-[0.62rem] text-cyan sm:text-[0.68rem]"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: duration.base, ease: easeOutExpo }}
              >
                <span className="opacity-60">//</span> Free Consultation
              </motion.p>
              <motion.h2
                className="mt-3 font-display text-[1.65rem] font-bold leading-tight tracking-[-0.03em] text-text sm:text-3xl md:text-4xl"
                initial={reduce ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: duration.slow, delay: 0.06, ease: easeOutExpo }}
              >
                Let&apos;s Discuss Your Next{' '}
                <span className="brand-gradient-text">Digital Project</span>
              </motion.h2>
              <motion.p
                className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:mt-4 sm:text-base md:text-lg"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: duration.slow, delay: 0.12, ease: easeOutExpo }}
              >
                Looking for a reliable technology partner? Schedule a meeting with our team to discuss
                your business requirements and explore how Bari Digital Private Limited can help.
              </motion.p>
              <motion.div
                className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:items-center sm:justify-center"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: duration.slow, delay: 0.2, ease: easeOutExpo }}
              >
                <CalendlyButton variant="primary" size="lg" className="w-full sm:w-auto">
                  <span className="sm:hidden">Book 30-Min Call</span>
                  <span className="hidden sm:inline">Schedule a 30-Minute Consultation</span>
                </CalendlyButton>
              </motion.div>
              <motion.p
                className="mt-4 text-xs leading-relaxed text-text-muted"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: duration.base, delay: 0.28, ease: easeOutExpo }}
              >
                Times show in your local timezone.{' '}
                <CalendlyFallbackLink className="font-medium text-cyan underline-offset-2 hover:underline">
                  Prefer a new tab?
                </CalendlyFallbackLink>
              </motion.p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
