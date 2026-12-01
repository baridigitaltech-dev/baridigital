import { Component, lazy, Suspense, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CalendlyButton } from '@/components/calendly/CalendlyButton'
import { siteConfig, techStack } from '@/data/site'
import { duration, easeOutExpo, staggerFast } from '@/lib/motion'

const HeroSphere = lazy(() =>
  import('@/components/3d/HeroSphere').then((m) => ({ default: m.HeroSphere })),
)

const orbitLabelMap: Record<string, string> = {
  'Tailwind CSS': 'Tailwind',
  PostgreSQL: 'Postgres',
  'Express.js': 'Express',
  'React Native': 'RN',
  JavaScript: 'JS',
  TypeScript: 'TS',
  Analytics: 'GA',
}

const orbitTechs = techStack.map((t) => ({
  label: orbitLabelMap[t.name] ?? t.name,
  category: t.category,
}))

function SphereFallback() {
  return (
    <div className="relative mx-auto aspect-square h-full w-full">
      <div className="absolute inset-[12%] animate-pulse rounded-full bg-gradient-to-br from-electric/35 via-purple/30 to-cyan/20 blur-2xl" />
      <div className="absolute inset-[28%] rounded-full border border-electric/20 bg-gradient-to-br from-purple/40 to-electric/30" />
    </div>
  )
}

class LazySphereBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return <SphereFallback />
    return this.props.children
  }
}

function OrbitPills({
  items,
  radius,
  duration,
  reverse,
  size = 'md',
}: {
  items: typeof orbitTechs
  radius: number
  duration: number
  reverse?: boolean
  size?: 'sm' | 'md'
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="absolute inset-0"
      animate={reduce ? undefined : { rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      {items.map((tech, i) => {
        const angle = (i / items.length) * Math.PI * 2 - Math.PI / 2
        const x = 50 + radius * Math.cos(angle)
        const y = 50 + radius * Math.sin(angle)
        const delay = i * 0.12

        return (
          <span
            key={tech.label}
            className="absolute"
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
          >
            <motion.span
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#d4af37]/35 bg-card/90 font-semibold tracking-wide shadow-[0_8px_24px_rgba(212,175,55,0.12)] backdrop-blur-xl ${
                size === 'sm' ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[10px]'
              }`}
              animate={
                reduce
                  ? undefined
                  : {
                      rotate: reverse ? 360 : -360,
                      y: [0, -3, 0, 2, 0],
                    }
              }
              transition={{
                rotate: { duration, repeat: Infinity, ease: 'linear' },
                y: { duration: 3.6 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay },
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#fff4c2] to-[#d4af37] shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
              <span className="gold-gradient-text">{tech.label}</span>
            </motion.span>
          </span>
        )
      })}
    </motion.div>
  )
}

function TechOrbitStage() {
  const reduce = useReducedMotion()
  const outer = orbitTechs.slice(0, 8)
  const middle = orbitTechs.slice(8, 15)
  const inner = orbitTechs.slice(15)

  return (
    <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[28rem] lg:max-w-[34rem]">
      <div className="relative mx-auto aspect-square w-full max-w-[18rem] sm:max-w-none">
        <div className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,var(--glow-blue)_0%,var(--glow-purple)_42%,transparent_70%)] blur-2xl" />
        <motion.div
          className="pointer-events-none absolute inset-[12%] rounded-full bg-gradient-to-br from-electric/20 via-transparent to-purple/20 blur-xl"
          animate={reduce ? undefined : { opacity: [0.45, 0.8, 0.45], scale: [1, 1.04, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="pointer-events-none absolute inset-[4%] rounded-full border border-electric/15" />
        <div className="pointer-events-none absolute inset-[14%] hidden rounded-full border border-dashed border-purple/20 sm:block" />
        <div className="pointer-events-none absolute inset-[24%] hidden rounded-full border border-cyan/15 sm:block" />
        <motion.div
          className="pointer-events-none absolute inset-[4%] hidden rounded-full sm:block"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--electric) 45%, transparent) 40deg, transparent 90deg, transparent 180deg, color-mix(in srgb, var(--purple) 40%, transparent) 220deg, transparent 280deg)',
            maskImage: 'radial-gradient(circle, transparent 66%, black 67%, black 69%, transparent 70%)',
            WebkitMaskImage:
              'radial-gradient(circle, transparent 66%, black 67%, black 69%, transparent 70%)',
          }}
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />

        <div className="absolute inset-[18%] overflow-hidden rounded-full sm:inset-[22%]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent" />
          <LazySphereBoundary>
            <Suspense fallback={<SphereFallback />}>
              <HeroSphere />
            </Suspense>
          </LazySphereBoundary>
        </div>

        <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-8 w-[55%] -translate-x-1/2 rounded-[100%] bg-purple/20 blur-2xl" />

        <div className="hidden sm:block">
          <OrbitPills items={outer} radius={48} duration={52} />
          <OrbitPills items={middle} radius={38} duration={38} reverse />
          <OrbitPills items={inner} radius={28} duration={28} size="sm" />
        </div>
      </div>

      <div className="relative mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] sm:hidden">
        <motion.div
          className="flex w-max gap-2 px-1"
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {[...orbitTechs, ...orbitTechs].map((tech, i) => (
            <span
              key={`${tech.label}-${i}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/35 bg-card/85 px-3 py-1.5 text-[11px] font-medium shadow-soft backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#fff4c2] to-[#d4af37]" />
              <span className="gold-gradient-text font-semibold">{tech.label}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden gradient-hero text-text min-h-[100svh] lg:min-h-[100svh]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 gradient-mesh opacity-25" />
        <div className="absolute left-[-20%] top-[8%] h-64 w-64 rounded-full bg-electric/14 blur-[90px] sm:h-[32rem] sm:w-[32rem]" />
        <div className="absolute bottom-[0%] right-[-18%] h-56 w-56 rounded-full bg-purple/14 blur-[90px] sm:h-[28rem] sm:w-[28rem]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-14 pt-24 sm:gap-10 sm:px-6 sm:pb-16 sm:pt-28 lg:min-h-[100svh] lg:grid-cols-[1.02fr_0.98fr] lg:gap-2 lg:px-8 lg:pt-24">
        <div className="relative z-10 order-1">
          <motion.div
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: duration.slow, ease: easeOutExpo }}
            className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/70 px-3 py-1.5 shadow-soft backdrop-blur-xl sm:px-3.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-cyan/70" />
              <span className="relative h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_color-mix(in_srgb,var(--cyan)_70%,transparent)]" />
            </span>
            <span className="font-mono-label text-[0.58rem] text-purple sm:text-[0.62rem]">
              <span className="opacity-55">//</span> {siteConfig.shortName}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: duration.slower, delay: 0.08, ease: easeOutExpo }}
            className="mt-5 max-w-xl font-display text-[1.85rem] font-bold leading-[1.12] tracking-[-0.03em] text-balance sm:mt-7 sm:text-[2.35rem] sm:text-5xl lg:text-[3.35rem]"
          >
            <span className="brand-gradient-text">{siteConfig.headline}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: duration.slow, delay: 0.16, ease: easeOutExpo }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-text-muted sm:mt-5 sm:text-[0.98rem] sm:text-lg"
          >
            {siteConfig.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, delay: 0.24, ease: easeOutExpo }}
            className="mobile-stack-cta mt-6 sm:mt-8"
          >
            <Button
              to="/services"
              variant="primary"
              size="lg"
              className=""
            >
              Explore Our Services
              <ArrowRight size={18} />
            </Button>
            <CalendlyButton variant="gold" size="lg">
              Schedule a Meeting
            </CalendlyButton>
            <Button to="/quote" variant="outline" size="lg" className="bg-card/55 backdrop-blur-md">
              Start Your Project
            </Button>
          </motion.div>

          <motion.div
            variants={staggerFast}
            initial="hidden"
            animate="show"
            className="mt-6 flex flex-wrap items-center gap-2 sm:mt-8"
          >
            {['Web', 'Apps', 'Cloud', 'AI', 'SEO'].map((item) => (
              <motion.span
                key={item}
                variants={{
                  hidden: { opacity: 0, y: 8, scale: 0.96 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: duration.base, ease: easeOutExpo },
                  },
                }}
                whileHover={{ y: -2, transition: { duration: duration.fast, ease: easeOutExpo } }}
                className="rounded-full border border-border bg-card/60 px-2.5 py-1 text-[11px] font-medium text-text-muted backdrop-blur sm:px-3 sm:text-xs"
              >
                {item}
              </motion.span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: duration.slow, delay: 0.48, ease: easeOutExpo }}
            className="mt-5 inline-flex items-center gap-2 text-sm text-text-muted sm:mt-7"
          >
            <Sparkles size={15} className="text-purple" />
            {siteConfig.tagline}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: duration.hero, delay: 0.12, ease: easeOutExpo }}
          className="relative order-2 w-full"
        >
          <TechOrbitStage />
        </motion.div>
      </div>
    </section>
  )
}
