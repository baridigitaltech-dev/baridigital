import { CheckCircle2 } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerGrid, StaggerItem } from '@/components/ui/StaggerGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteConfig, whyChooseUs } from '@/data/site'

export function WhyChooseUs() {
  return (
    <section className="section-shell bg-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimatedSection variant="slideRight">
            <SectionHeading
              align="left"
              eyebrow="Why Choose Bari Digital?"
              title="A Technology Partner Built for Trust"
              description="We combine modern engineering with clear communication so every project feels predictable, premium, and business-focused."
            />
            <div className="panel-futuristic scan-sheen relative overflow-hidden rounded-2xl p-8">
              <div className="pointer-events-none absolute -right-8 top-0 h-32 w-32 rounded-full bg-electric/20 blur-3xl" />
              <p className="relative font-display text-2xl font-semibold leading-snug text-text">
                {siteConfig.tagline}
              </p>
              <p className="relative mt-3 text-sm text-text-muted">{siteConfig.motto}</p>
            </div>
          </AnimatedSection>

          <StaggerGrid className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <StaggerItem key={item.title}>
                <div className="panel-futuristic h-full rounded-2xl p-5">
                  <CheckCircle2 className="text-cyan" size={22} />
                  <h3 className="mt-3 font-display text-base font-semibold text-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  )
}
