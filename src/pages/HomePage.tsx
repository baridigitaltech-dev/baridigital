import { SEO } from '@/components/seo/SEO'
import { Hero } from '@/components/home/Hero'
import { ConsultationCTA } from '@/components/home/ConsultationCTA'
import { Intro } from '@/components/home/Intro'
import { OfficeShowcase } from '@/components/home/OfficeShowcase'
import { ServicesGrid } from '@/components/home/ServicesGrid'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { PortfolioPreview } from '@/components/home/PortfolioPreview'
import { Process } from '@/components/home/Process'
import { TechStack } from '@/components/home/TechStack'
import { Testimonials } from '@/components/home/Testimonials'
import { CTA } from '@/components/home/CTA'

export function HomePage() {
  return (
    <>
      <SEO
        path="/"
        title="Building Tomorrow's Digital Experiences"
        description="Bari Digital Private Limited transforms ambitious ideas into innovative digital solutions for clients across India, Ireland, the UK, Canada and global markets."
      />
      <Hero />
      <ConsultationCTA />
      <Intro />
      <OfficeShowcase />
      <ServicesGrid />
      <WhyChooseUs />
      <PortfolioPreview limit={6} showFilters={false} />
      <Process />
      <TechStack />
      <Testimonials />
      <CTA />
    </>
  )
}
