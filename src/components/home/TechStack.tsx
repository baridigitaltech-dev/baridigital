import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerGrid, StaggerItem } from '@/components/ui/StaggerGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { techStack } from '@/data/site'

export function TechStack() {
  return (
    <section className="section-shell aurora-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Technology Ecosystem"
            title="Tools We Work With"
            description="A practical stack for modern product delivery. Capabilities vary by project requirements and team expertise."
          />
        </AnimatedSection>

        <StaggerGrid fast className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {techStack.map((tech) => (
            <StaggerItem key={tech.name}>
              <div className="panel-futuristic group flex h-full flex-col items-center justify-center rounded-2xl px-3 py-5 text-center">
                <span className="mb-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#fff4c2] to-[#d4af37] opacity-90 shadow-[0_0_10px_rgba(212,175,55,0.45)] transition-transform duration-300 group-hover:scale-125" />
                <span className="font-display text-sm font-semibold text-text">{tech.name}</span>
                <span className="mt-1 font-mono-label text-[0.52rem] text-text-muted">
                  {tech.category}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}
