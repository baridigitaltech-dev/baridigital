import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Bot,
  Code2,
  Cpu,
  Globe,
  Megaphone,
  Palette,
  Search,
  ShoppingBag,
  Smartphone,
} from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerGrid, StaggerItem } from '@/components/ui/StaggerGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { services } from '@/data/services'

const iconMap = {
  Globe,
  Code2,
  Smartphone,
  Palette,
  ShoppingBag,
  Megaphone,
  Search,
  Cpu,
  Bot,
} as const

export function ServicesGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services

  return (
    <section className="section-shell aurora-bg py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Our Services"
            title="Capabilities Built for Modern Businesses"
            description="From websites and applications to SEO, e-commerce, and automation — designed for Indian and international clients."
          />
        </AnimatedSection>

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || Globe
            return (
              <StaggerItem key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="panel-futuristic group flex h-full flex-col rounded-2xl p-5 sm:p-6"
                >
                  <span className="icon-glow mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric/25 to-purple/25 text-cyan transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:from-electric group-hover:to-purple group-hover:text-[color:var(--btn-text)]">
                    <Icon size={22} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-text">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-cyan">
                    Learn More{' '}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </StaggerItem>
            )
          })}
        </StaggerGrid>

        {limit && (
          <AnimatedSection delay={0.15} className="mt-12 text-center">
            <Button to="/services" variant="secondary">
              View All Services
            </Button>
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}
