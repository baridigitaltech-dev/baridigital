import { SEO } from '@/components/seo/SEO'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CTA } from '@/components/home/CTA'
import { OfficeShowcase } from '@/components/home/OfficeShowcase'
import { coreValues, siteConfig, whyChooseUs } from '@/data/site'
import { services } from '@/data/services'

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Bari Digital Private Limited — our mission, vision, values, and technology approach."
        path="/about"
      />
      <section className="gradient-navy pt-32 pb-20 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <p className="font-mono-label text-xs text-purple">About Us</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold md:text-5xl">
            Technology Partners for Ambitious Brands
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/70">
            {siteConfig.name} delivers websites, software, digital marketing, and product experiences
            with a focus on innovation, quality, and long-term partnerships.
          </p>
        </div>
      </section>

      <OfficeShowcase />

      <section className="bg-bg py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Technology Meets Creativity"
              description="We help organizations turn ideas into reliable digital products — with clarity at every step and craftsmanship that feels international."
            />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="space-y-6 rounded-3xl border border-border bg-card p-8">
              <div>
                <p className="font-mono-label text-xs text-cyan">Mission</p>
                <p className="mt-2 text-text-muted">
                  Build digital products that create measurable business value through thoughtful design
                  and dependable engineering.
                </p>
              </div>
              <div>
                <p className="font-mono-label text-xs text-purple">Vision</p>
                <p className="mt-2 text-text-muted">
                  Become a trusted digital partner across India and global markets — known for transparent
                  delivery and modern craftsmanship.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading eyebrow="Core Values" title="Principles That Guide Every Engagement" />
          </AnimatedSection>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.04}>
                <div className="glass h-full rounded-2xl p-5">
                  <h3 className="font-display font-semibold text-text">{v.title}</h3>
                  <p className="mt-2 text-sm text-text-muted">{v.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Our Approach"
              title="Modern stacks for modern businesses"
              description="We work across frontend, backend, mobile, design, marketing, and automation — based on project needs."
            />
          </AnimatedSection>
          <div className="flex flex-wrap justify-center gap-3">
            {Array.from(new Set(services.flatMap((s) => s.technologies))).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-text"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-secondary py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-6 lg:grid-cols-2 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              align="left"
              eyebrow="Work Philosophy"
              title="Clarity over complexity"
              description="We prefer honest scoping, iterative delivery, and designs that serve the business — not decoration for its own sake."
            />
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-text">Why Businesses Trust Us</h3>
              {whyChooseUs.map((item) => (
                <div key={item.title} className="border-l-2 border-electric pl-4">
                  <p className="font-medium text-text">{item.title}</p>
                  <p className="mt-1 text-sm text-text-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTA />
    </>
  )
}
