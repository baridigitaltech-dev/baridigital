import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'
import { SoftFloat } from '@/components/ui/SoftFloat'
import { siteConfig } from '@/data/site'
import { duration, easeOutExpo, staggerContainer } from '@/lib/motion'

const rows = [
  { label: 'Focus', value: 'Web, Apps & Digital Growth' },
  { label: 'Approach', value: 'Discovery → Build → Launch' },
  { label: 'Markets', value: 'India · Ireland · UK · Canada' },
]

export function Intro() {
  const reduce = useReducedMotion()

  return (
    <section className="section-shell bg-bg py-14 sm:py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 md:grid-cols-2 md:px-6 lg:px-8">
        <AnimatedSection variant="slideRight">
          <p className="font-mono-label text-[0.68rem] text-cyan">
            <span className="opacity-60">//</span> Company Introduction
          </p>
          <h2 className="mt-3 font-display text-[1.7rem] font-bold tracking-[-0.03em] text-text sm:text-3xl md:text-4xl">
            Technology Meets{' '}
            <span className="brand-gradient-text">Creativity.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-text-muted sm:mt-5 sm:text-base md:text-lg">
            Bari Digital Private Limited helps businesses transform ambitious ideas into digital
            products — combining thoughtful design, modern engineering, and clear communication for
            clients across India, Ireland, the UK, Canada, and beyond.
          </p>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            {siteConfig.description}
          </p>
          <div className="mt-8">
            <Button to="/about" variant="secondary">
              Learn More About Us
              <ArrowRight size={16} />
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} variant="fadeScale">
          <div className="panel-futuristic relative overflow-hidden rounded-3xl p-8 md:p-10">
            <SoftFloat className="pointer-events-none absolute -right-10 -top-10" y={10} duration={5.2}>
              <div className="h-44 w-44 rounded-full bg-electric/25 blur-3xl" />
            </SoftFloat>
            <SoftFloat className="pointer-events-none absolute -bottom-12 -left-8" y={8} duration={6} delay={0.4}>
              <div className="h-44 w-44 rounded-full bg-purple/25 blur-3xl" />
            </SoftFloat>
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />

            <motion.div
              className="relative space-y-4"
              variants={staggerContainer}
              initial={reduce ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              {[...rows, { label: 'Promise', value: siteConfig.tagline }].map((row) => (
                <motion.div
                  key={row.label}
                  variants={{
                    hidden: { opacity: 0, x: 18, filter: 'blur(4px)' },
                    show: {
                      opacity: 1,
                      x: 0,
                      filter: 'blur(0px)',
                      transition: { duration: duration.slow, ease: easeOutExpo },
                    },
                  }}
                  whileHover={
                    reduce
                      ? undefined
                      : { x: 4, transition: { duration: duration.fast, ease: easeOutExpo } }
                  }
                  className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-bg/45 px-4 py-3.5 backdrop-blur-sm"
                >
                  <span className="font-mono-label text-[0.62rem] text-purple">{row.label}</span>
                  <span className="text-right text-sm font-medium text-text">{row.value}</span>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  show: { opacity: 1, transition: { duration: duration.base, ease: easeOutExpo } },
                }}
              >
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-cyan transition-colors hover:text-electric"
                >
                  View selected work <ArrowRight size={14} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
