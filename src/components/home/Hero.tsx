import { Component, lazy, Suspense, type CSSProperties, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CalendlyButton } from '@/components/calendly/CalendlyButton'
import { ConstellationField } from '@/components/ui/ConstellationField'
import { siteConfig } from '@/data/site'
import { duration, easeOutExpo, staggerFast } from '@/lib/motion'

const HeroSphere = lazy(() =>
  import('@/components/3d/HeroSphere').then((m) => ({ default: m.HeroSphere })),
)

type OrbitLogo = { label: string; logo: string; angle: number }

function evenlySpaced(items: Omit<OrbitLogo, 'angle'>[]): OrbitLogo[] {
  const step = 360 / items.length
  return items.map((item, i) => ({ ...item, angle: i * step }))
}

/** Outer ring — main stack */
const outerOrbitLogos = evenlySpaced([
  { label: 'React', logo: '/logos/react.svg' },
  { label: 'TypeScript', logo: '/logos/typescript.svg' },
  { label: 'Next.js', logo: '/logos/nextjs.svg' },
  { label: 'Flutter', logo: '/logos/flutter.svg' },
  { label: 'AWS', logo: '/logos/aws.svg' },
  { label: 'Figma', logo: '/logos/figma.svg' },
  { label: 'Docker', logo: '/logos/docker.svg' },
  { label: 'OpenAI', logo: '/logos/openai.svg' },
])

/** Inner ring — supporting stack (counter-orbit) */
const innerOrbitLogos = evenlySpaced([
  { label: 'Node.js', logo: '/logos/nodejs.svg' },
  { label: 'Postgres', logo: '/logos/postgres.svg' },
  { label: 'MongoDB', logo: '/logos/mongodb.svg' },
  { label: 'Vite', logo: '/logos/vite.svg' },
  { label: 'Tailwind', logo: '/logos/tailwind.svg' },
  { label: 'Python', logo: '/logos/python.svg' },
  { label: 'Firebase', logo: '/logos/firebase.svg' },
  { label: 'Git', logo: '/logos/git.svg' },
])

const allOrbitLogos = [...outerOrbitLogos, ...innerOrbitLogos]

function SphereFallback() {
  return (
    <div className="relative mx-auto aspect-square h-full w-full">
      <div className="absolute inset-[10%] animate-pulse rounded-full bg-gradient-to-br from-electric/25 via-[#d4af37]/15 to-cyan/15 blur-3xl" />
      <div className="absolute inset-[28%] rounded-full border border-white/10 bg-gradient-to-br from-white/8 to-transparent" />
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

/** GPU CSS orbit — silky smooth, logos stay upright via reverse spin */
function LogoOrbitRing({
  items,
  radiusCqi,
  durationSec,
  reverse = false,
  size = 'md',
}: {
  items: OrbitLogo[]
  radiusCqi: number
  durationSec: number
  reverse?: boolean
  size?: 'sm' | 'md'
}) {
  return (
    <div
      className={`hero-logo-orbit ${reverse ? 'hero-logo-orbit--reverse' : 'hero-logo-orbit--cw'}`}
      style={{ '--orbit-duration': `${durationSec}s` } as CSSProperties}
    >
      {items.map((tech) => (
        <div
          key={tech.label}
          className="hero-logo-orbit__arm"
          style={
            {
              '--orbit-angle': `${tech.angle}deg`,
              '--orbit-radius': `${radiusCqi}cqi`,
            } as CSSProperties
          }
        >
          <div className="hero-logo-orbit__face">
            <span
              className={`hero-tech-chip hero-tech-chip--logo ${size === 'sm' ? 'hero-tech-chip--logo-sm' : ''}`}
              title={tech.label}
              aria-label={tech.label}
            >
              <img
                src={tech.logo}
                alt=""
                className="hero-tech-chip__logo"
                width={size === 'sm' ? 18 : 22}
                height={size === 'sm' ? 18 : 22}
                draggable={false}
                loading="eager"
                decoding="async"
              />
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function TechOrbitStage() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[30rem] lg:max-w-[34rem]">
      <div className="hero-orbit-stage relative mx-auto aspect-square w-full">
        {/* Soft site-matched bloom — restrained so it blends into the dark hero */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12)_0%,rgba(212,175,55,0.04)_42%,transparent_70%)] blur-2xl" />
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300/8 via-transparent to-[#d4af37]/6 blur-xl"
          animate={reduce ? undefined : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.03, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Dual orbital path rings — CSS only (no JS spin) */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/14" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#d4af37]/22" />
        <div
          className="hero-orbit-sheen pointer-events-none absolute left-1/2 top-1/2 z-[1] hidden h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full sm:block"
          style={{
            background:
              'conic-gradient(from 120deg, transparent 0deg, rgba(34,211,238,0.28) 28deg, transparent 70deg, transparent 200deg, rgba(212,175,55,0.22) 230deg, transparent 280deg)',
            maskImage:
              'radial-gradient(circle, transparent 68%, black 69%, black 70.5%, transparent 71.5%)',
            WebkitMaskImage:
              'radial-gradient(circle, transparent 68%, black 69%, black 70.5%, transparent 71.5%)',
          }}
        />

        {/* Globe canvas */}
        <div className="absolute left-1/2 top-1/2 z-[3] h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2">
          <LazySphereBoundary>
            <Suspense fallback={<SphereFallback />}>
              <HeroSphere />
            </Suspense>
          </LazySphereBoundary>
        </div>

        <div className="pointer-events-none absolute bottom-[14%] left-1/2 h-8 w-[40%] -translate-x-1/2 rounded-[100%] bg-cyan-400/8 blur-2xl" />

        {/* Two-layer GPU orbit */}
        <div className="pointer-events-none absolute inset-0 z-[4] hidden sm:block">
          <LogoOrbitRing items={outerOrbitLogos} radiusCqi={45} durationSec={32} size="md" />
          <LogoOrbitRing
            items={innerOrbitLogos}
            radiusCqi={36}
            durationSec={24}
            reverse
            size="sm"
          />
        </div>
      </div>

      {/* Mobile marquee — all logos */}
      <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] sm:hidden">
        <motion.div
          className="flex w-max gap-2.5 px-1"
          animate={reduce ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        >
          {[...allOrbitLogos, ...allOrbitLogos].map((tech, i) => (
            <span
              key={`${tech.label}-${i}`}
              className="hero-tech-chip hero-tech-chip--logo hero-tech-chip--static"
              title={tech.label}
              aria-label={tech.label}
            >
              <img
                src={tech.logo}
                alt=""
                className="hero-tech-chip__logo"
                width={22}
                height={22}
                draggable={false}
              />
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
        <div className="absolute inset-0 gradient-mesh opacity-20" />
        <div className="absolute left-[-18%] top-[6%] h-72 w-72 rounded-full bg-electric/10 blur-[100px] sm:h-[34rem] sm:w-[34rem]" />
        <div className="absolute bottom-[-5%] right-[-14%] h-64 w-64 rounded-full bg-[#d4af37]/10 blur-[100px] sm:h-[30rem] sm:w-[30rem]" />
      </div>

      {/* Constellation across the full hero section only */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <ConstellationField className="hero-constellation" />
      </div>

      <div className="relative z-[2] mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-24 sm:gap-12 sm:px-6 sm:pb-16 sm:pt-28 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-8 lg:pt-24">
        <div className="relative z-10 order-1">
          <motion.div
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: duration.slow, ease: easeOutExpo }}
            className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/70 px-3 py-1.5 shadow-soft backdrop-blur-xl sm:px-3.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#d4af37]/70" />
              <span className="relative h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_10px_rgba(212,175,55,0.7)]" />
            </span>
            <span className="font-mono-label text-[0.58rem] text-text-muted sm:text-[0.62rem]">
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
            <Button to="/services" variant="primary" size="lg">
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
            <Sparkles size={15} className="text-[#d4af37]" />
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
