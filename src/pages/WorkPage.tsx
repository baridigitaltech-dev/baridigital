import { SEO } from '@/components/seo/SEO'
import { PortfolioPreview } from '@/components/home/PortfolioPreview'

export function WorkPage() {
  return (
    <>
      <SEO
        path="/work"
        title="Portfolio"
        description="Explore projects from Bari Digital across websites, apps, CMS platforms, and digital products."
      />
      <section className="bg-bg pt-28 pb-8 md:pt-32">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <p className="font-mono-label text-xs text-cyan">Our Work</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold text-text md:text-5xl">
            Portfolio & Selected Projects
          </h1>
          <p className="mt-4 max-w-2xl text-text-muted">
            Explore delivered projects across CRMs, CMS platforms, restaurant systems, websites, apps,
            design systems, and digital growth platforms.
          </p>
        </div>
      </section>
      <PortfolioPreview showFilters showSearch />
    </>
  )
}
