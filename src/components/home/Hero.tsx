import { Component, lazy, Suspense, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { siteConfig, techStack } from '@/data/site'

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

const accentByCategory: Record<string, string> = {
  Frontend: 'bg-electric',
  Backend: 'bg-purple',
  Language: 'bg-cyan',
  Database: 'bg-electric',
  Mobile: 'bg-purple',
  CMS: 'bg-cyan',
  Cloud: 'bg-electric',
  DevOps: 'bg-purple',
  Workflow: 'bg-cyan',
  'UI/UX': 'bg-purple',
  AI: 'bg-cyan',
  Growth: 'bg-electric',
}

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
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border/80 bg-card/90 font-semibold tracking-wide text-text shadow-[0_8px_24px_rgba(15,23,42,0.08)] backdrop-blur-xl ${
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
              <span
                className={`h-1.5 w-1.5 rounded-full ${accentByCategory[tech.category] ?? 'bg-electric'} shadow-[0_0_8px_currentColor]`}
              />
              {tech.label}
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
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative aspect-square">
        {/* ambient stage glow */}
        <div className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(40,123,255,0.18)_0%,rgba(150,91,255,0.12)_42%,transparent_70%)] blur-2xl" />
        <motion.div
          className="pointer-events-none absolute inset-[12%] rounded-full bg-gradient-to-br from-electric/20 via-transparent to-purple/20 blur-xl"
          animate={reduce ? undefined : { opacity: [0.45, 0.8, 0.45], scale: [1, 1.04, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* decorative orbit tracks */}
        <div className="pointer-events-none absolute inset-[4%] rounded-full border border-electric/15" />
        <div className="pointer-events-none absolute inset-[14%] rounded-full border border-dashed border-purple/20" />
        <div className="pointer-events-none absolute inset-[24%] rounded-full border border-cyan/15" />
        <motion.div
          className="pointer-events-none absolute inset-[4%] rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(40,123,255,0.35) 40deg, transparent 90deg, transparent 180deg, rgba(150,91,255,0.3) 220deg, transparent 280deg)',
            maskImage: 'radial-gradient(circle, transparent 66%, black 67%, black 69%, transparent 70%)',
            WebkitMaskImage:
              'radial-gradient(circle, transparent 66%, black 67%, black 69%, transparent 70%)',
          }}
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />

        {/* sphere */}
        <div className="absolute inset-[22%] overflow-hidden rounded-full">
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent" />
          <LazySphereBoundary>
            <Suspense fallback={<SphereFallback />}>
              <HeroSphere />
            </Suspense>
          </LazySphereBoundary>
        </div>

        {/* soft base reflection */}
        <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-8 w-[55%] -translate-x-1/2 rounded-[100%] bg-purple/20 blur-2xl" />

        <div className="hidden sm:block">
          <OrbitPills items={outer} radius={48} duration={52} />
          <OrbitPills items={middle} radius={38} duration={38} reverse />
          <OrbitPills items={inner} radius={28} duration={28} size="sm" />
        </div>
      </div>

      {/* mobile-friendly tech strip under visual */}
      <div className="mt-3 overflow-hidden sm:hidden">
        <motion.div
          className="flex w-max gap-2"
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {[...orbitTechs, ...orbitTechs].map((tech, i) => (
            <span
              key={`${tech.label}-${i}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1 text-[11px] font-medium text-text shadow-soft backdrop-blur"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${accentByCategory[tech.category] ?? 'bg-electric'}`} />
              {tech.label}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden gradient-hero text-text">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 gradient-mesh opacity-25" />
        <div className="absolute left-[-12%] top-[12%] h-[32rem] w-[32rem] rounded-full bg-electric/12 blur-[110px]" />
        <div className="absolute bottom-[0%] right-[-10%] h-[28rem] w-[28rem] rounded-full bg-purple/14 blur-[120px]" />
        <div className="absolute left-[40%] top-[55%] h-72 w-72 -translate-x-1/2 rounded-full bg-cyan/10 blur-[90px]" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-4 pb-16 pt-28 md:gap-12 md:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-2 lg:px-8 lg:pt-24">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/70 px-3.5 py-1.5 shadow-soft backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-cyan/70" />
              <span className="relative h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_#22D3EE]" />
            </span>
            <span className="font-mono-label text-[0.62rem] text-purple">
              <span className="opacity-55">//</span> {siteConfig.shortName}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl font-display text-[2.35rem] font-bold leading-[1.08] tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.35rem]"
          >
            <span className="brand-gradient-text">{siteConfig.headline}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-text-muted sm:text-lg"
          >
            {siteConfig.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button
              to="/services"
              variant="primary"
              size="lg"
              className="shadow-[0_12px_34px_rgba(40,123,255,0.32)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Explore Our Services
              <ArrowRight size={18} />
            </Button>
            <Button
              to="/quote"
              variant="outline"
              size="lg"
              className="bg-card/55 backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5"
            >
              Start Your Project
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {['Web', 'Apps', 'Cloud', 'AI', 'SEO'].map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-text-muted backdrop-blur"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-7 inline-flex items-center gap-2 text-sm text-text-muted"
          >
            <Sparkles size={15} className="text-purple" />
            {siteConfig.tagline}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
        >
          <TechOrbitStage />
        </motion.div>
      </div>
    </section>
  )
}
