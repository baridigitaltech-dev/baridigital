import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { officePhotos } from '@/data/office'

export function OfficeShowcase() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const photo = officePhotos[active]

  useEffect(() => {
    if (paused || reduce) return
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % officePhotos.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [paused, reduce])

  function go(dir: -1 | 1) {
    setActive((i) => (i + dir + officePhotos.length) % officePhotos.length)
  }

  return (
    <section className="section-shell overflow-hidden aurora-bg py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Our Workspace"
            title="Inside Bari Digital"
            description="A modern Kolkata studio built for focused engineering, creative collaboration, and client conversations."
          />
        </AnimatedSection>

        <div
          className="relative grid items-stretch gap-6 lg:grid-cols-[1.35fr_0.65fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatedSection className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card shadow-soft sm:aspect-[16/10] sm:rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={photo.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: reduce ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div
                    className="h-full w-full"
                    animate={
                      reduce
                        ? undefined
                        : { scale: [1, 1.06, 1], x: [0, -8, 0], y: [0, -4, 0] }
                    }
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <picture>
                      <source srcSet={photo.webp} type="image/webp" />
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="h-full w-full object-cover"
                        loading="eager"
                        decoding="async"
                      />
                    </picture>
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                    <p className="font-mono-label text-[0.65rem] text-cyan">{photo.title}</p>
                    <p className="mt-2 max-w-xl text-sm text-white/85 md:text-base">{photo.caption}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="absolute right-4 top-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur hover:bg-black/55"
                  aria-label="Previous office photo"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur hover:bg-black/55"
                  aria-label="Next office photo"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="absolute bottom-4 right-4 flex gap-1.5 md:bottom-6 md:right-6">
                {officePhotos.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show ${item.title}`}
                    onClick={() => setActive(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === active ? 'w-7 bg-cyan' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="flex flex-col gap-3">
            {officePhotos.map((item, i) => (
              <AnimatedSection key={item.id} delay={i * 0.05}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 ${
                    i === active
                      ? 'border-electric/40 bg-card shadow-[0_0_0_1px_color-mix(in_srgb,var(--electric)_20%,transparent)]'
                      : 'border-border bg-card/60 hover:border-electric/30 hover:bg-card'
                  }`}
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                    <picture>
                      <source srcSet={item.webp} type="image/webp" />
                      <img
                        src={item.src}
                        alt=""
                        className={`h-full w-full object-cover transition-transform duration-500 ${
                          i === active ? 'scale-110' : 'scale-100 group-hover:scale-105'
                        }`}
                        loading="lazy"
                      />
                    </picture>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-text">{item.title}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-text-muted">{item.caption}</p>
                  </div>
                </button>
              </AnimatedSection>
            ))}

            <div className="mt-auto flex items-start gap-2 rounded-2xl border border-border bg-card/70 p-4 text-sm text-text-muted">
              <MapPin size={16} className="mt-0.5 shrink-0 text-electric" />
              <span>1865, Rajdanga Main Road, Kolkata – 700 107, West Bengal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
