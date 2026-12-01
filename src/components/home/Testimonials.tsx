import { Quote } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerGrid, StaggerItem } from '@/components/ui/StaggerGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { siteConfig } from '@/data/site'
import { testimonials } from '@/data/testimonials'

export function Testimonials() {
  const genuine = testimonials.filter((t) => !t.isSample)
  const showSamples = siteConfig.showSampleTestimonials && genuine.length === 0
  const items = genuine.length > 0 ? genuine : showSamples ? testimonials : []

  if (items.length === 0) return null

  return (
    <section className="section-shell aurora-bg py-20 text-text md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Testimonials"
            title="What Clients Say About Working With Us"
            description={
              genuine.length > 0
                ? 'Authorized feedback from clients we have worked with.'
                : 'Sample testimonials for development only. Real client reviews will replace these once available.'
            }
          />
        </AnimatedSection>

        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.id}>
              <figure className="panel-futuristic flex h-full flex-col rounded-2xl p-6">
                <div className="mb-4 flex items-center justify-between">
                  <Quote className="text-purple" size={28} />
                  {item.isSample && (
                    <span className="rounded-md border border-border bg-bg/60 px-2 py-0.5 font-mono-label text-[0.55rem] text-text-muted">
                      Sample Review
                    </span>
                  )}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-text-muted">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-display font-semibold text-text">{item.authorLabel}</p>
                  <p className="mt-1 text-xs text-text-muted">{item.roleLabel}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}
