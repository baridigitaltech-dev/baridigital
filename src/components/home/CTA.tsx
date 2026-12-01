import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SoftFloat } from '@/components/ui/SoftFloat'
import { Button } from '@/components/ui/Button'
import { CalendlyButton } from '@/components/calendly/CalendlyButton'
import { duration, easeOutExpo, staggerFast } from '@/lib/motion'

export function CTA() {
  const reduce = useReducedMotion()

  return (
    <section className="bg-bg py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection variant="fadeScale">
          <div className="panel-futuristic scan-sheen relative overflow-hidden rounded-[1.75rem] px-8 py-16 text-center md:px-16">
            <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-35" />
            <SoftFloat className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2" y={14} duration={5.8}>
              <div className="h-48 w-48 rounded-full bg-electric/30 blur-3xl" />
            </SoftFloat>
            <SoftFloat
              className="pointer-events-none absolute bottom-0 right-[15%]"
              y={10}
              duration={6.4}
              delay={0.35}
            >
              <div className="h-40 w-40 rounded-full bg-purple/25 blur-3xl" />
            </SoftFloat>
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />

            <div className="relative">
              <motion.p
                className="font-mono-label text-[0.68rem] text-purple"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: duration.base, ease: easeOutExpo }}
              >
                <span className="opacity-60">//</span> Let&apos;s Collaborate
              </motion.p>
              <motion.h2
                className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-text md:text-4xl"
                initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: duration.slow, delay: 0.06, ease: easeOutExpo }}
              >
                Have an Idea? Let&apos;s Build Something{' '}
                <span className="brand-gradient-text">Amazing.</span>
              </motion.h2>
              <motion.p
                className="mx-auto mt-4 max-w-xl text-text-muted"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: duration.slow, delay: 0.12, ease: easeOutExpo }}
              >
                Tell us about your project. Let&apos;s explore how technology can help your business grow.
              </motion.p>
              <motion.div
                className="mobile-stack-cta mt-7 justify-center sm:mt-8"
                variants={staggerFast}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={{ once: true }}
              >
                {[
                  <CalendlyButton key="meet" variant="primary" size="lg">
                    Schedule a Meeting
                  </CalendlyButton>,
                  <Button key="quote" to="/quote" variant="secondary" size="lg">
                    Start a Project
                    <ArrowRight size={18} />
                  </Button>,
                  <Button key="contact" to="/contact" variant="outline" size="lg">
                    Contact Our Team
                  </Button>,
                ].map((node) => (
                  <motion.div
                    key={node.key}
                    variants={{
                      hidden: { opacity: 0, y: 14, scale: 0.98 },
                      show: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: { duration: duration.slow, ease: easeOutExpo },
                      },
                    }}
                  >
                    {node}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
