import type { Transition, Variants } from 'framer-motion'

/** Premium easing curves — use consistently across the site */
export const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1]
export const easeOutQuart: [number, number, number, number] = [0.25, 1, 0.5, 1]
export const easeInOutSoft: [number, number, number, number] = [0.45, 0, 0.55, 1]

/** Accurate timing scale (seconds) */
export const duration = {
  instant: 0.15,
  fast: 0.28,
  base: 0.45,
  slow: 0.7,
  slower: 0.95,
  hero: 1.05,
} as const

export const springSoft = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
  mass: 0.85,
}

export const springSnappy = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 32,
  mass: 0.7,
}

export const tweenOut = (ms: number = duration.slow, delay = 0): Transition => ({
  duration: ms,
  delay,
  ease: easeOutExpo,
})

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: tweenOut(duration.slow),
  },
}

export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: tweenOut(duration.slower),
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: tweenOut(duration.base),
  },
}

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -24, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: tweenOut(duration.slow),
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.08,
    },
  },
}

export const staggerFast: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
}

export const cardItem: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: tweenOut(duration.slow),
  },
}

export const navItem: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: {
    opacity: 1,
    x: 0,
    transition: tweenOut(duration.fast),
  },
}

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: tweenOut(duration.base),
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: 'blur(4px)',
    transition: tweenOut(duration.fast),
  },
}
