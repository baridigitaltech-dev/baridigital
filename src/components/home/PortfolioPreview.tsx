import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerGrid, StaggerItem } from '@/components/ui/StaggerGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { portfolioCategories, projects, type ProjectCategory } from '@/data/portfolio'

export function PortfolioPreview({
  showFilters = true,
  showSearch = false,
  limit,
}: {
  showFilters?: boolean
  showSearch?: boolean
  limit?: number
}) {
  const [active, setActive] = useState<ProjectCategory | 'All'>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const base = active === 'All' ? projects : projects.filter((p) => p.category === active)
    const q = query.trim().toLowerCase()
    const searched = q
      ? base.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.technologies.some((t) => t.toLowerCase().includes(q)),
        )
      : base
    return searched.slice(0, limit ?? searched.length)
  }, [active, query, limit])

  return (
    <section className="section-shell aurora-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects That Deliver Real Business Impact"
            description="From immigration CMS & CRM platforms to restaurant booking systems, e-commerce, and growth products — built with clarity, performance, and premium design."
          />
        </AnimatedSection>

        {(showFilters || showSearch) && (
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {showFilters && (
              <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                {portfolioCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActive(cat)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active === cat
                        ? 'btn-theme-primary'
                        : 'border border-border bg-card text-text-muted hover:border-electric/40 hover:text-text'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
            {showSearch && (
              <label className="relative block w-full sm:max-w-xs">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full rounded-xl border border-border bg-card py-2.5 pl-9 pr-3 text-sm text-text outline-none placeholder:text-text-muted focus:border-electric"
                />
              </label>
            )}
          </div>
        )}

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <StaggerItem key={project.slug}>
              <Link
                to={`/work/${project.slug}`}
                className="panel-futuristic group flex h-full flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <picture>
                    {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end gap-2 p-4">
                    <span className="rounded-full border border-white/20 bg-black/35 px-2.5 py-1 font-mono-label text-[0.55rem] text-white/85 backdrop-blur">
                      {project.category}
                    </span>
                    {project.isSample && (
                      <span className="rounded-full bg-purple/30 px-2 py-1 font-mono-label text-[0.55rem] text-white">
                        Demo
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold text-text group-hover:text-cyan">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                    {project.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-bg-secondary px-2 py-0.5 text-[11px] text-text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-cyan">
                    View Details <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-text-muted">No projects match your filters.</p>
        )}

        {limit && (
          <div className="mt-12 text-center">
            <Button to="/work" variant="secondary">
              View Full Portfolio
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
