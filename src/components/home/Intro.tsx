import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'
import { siteConfig } from '@/data/site'

export function Intro() {
  return (
    <section className="section-shell bg-bg py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-6 lg:px-8">
        <AnimatedSection>
          <p className="font-mono-label text-[0.68rem] text-cyan">
            <span className="opacity-60">//</span> Company Introduction
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-text md:text-4xl">
            Technology Meets{' '}
            <span className="brand-gradient-text">Creativity.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-muted md:text-lg">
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

        <AnimatedSection delay={0.1}>
          <div className="panel-futuristic relative overflow-hidden rounded-3xl p-8 md:p-10">
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-electric/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-purple/25 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
            <div className="relative space-y-4">
              {[
                { label: 'Focus', value: 'Web, Apps & Digital Growth' },
                { label: 'Approach', value: 'Discovery → Build → Launch' },
                { label: 'Markets', value: 'India · Ireland · UK · Canada' },
                { label: 'Promise', value: siteConfig.tagline },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-bg/45 px-4 py-3.5 backdrop-blur-sm"
                >
                  <span className="font-mono-label text-[0.62rem] text-purple">{row.label}</span>
                  <span className="text-right text-sm font-medium text-text">{row.value}</span>
                </div>
              ))}
              <Link
                to="/work"
                className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-cyan transition-colors hover:text-electric"
              >
                View selected work <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
