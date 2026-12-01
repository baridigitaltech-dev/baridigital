import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useScrollDirection } from '@/context/ScrollDirectionContext'
import { duration, easeOutExpo } from '@/lib/motion'

type VariantName = 'fadeUp' | 'fadeScale' | 'slideRight'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  variant?: VariantName
  once?: boolean
}

type Pose = {
  opacity: number
  y?: number
  x?: number
  scale?: number
  filter?: string
}

function enterFrom(variant: VariantName, direction: 'down' | 'up'): Pose {
  if (variant === 'fadeScale') {
    return {
      opacity: 0,
      scale: 0.94,
      y: direction === 'down' ? 32 : -32,
      filter: 'blur(6px)',
    }
  }
  if (variant === 'slideRight') {
    return {
      opacity: 0,
      x: direction === 'down' ? -28 : 28,
      filter: 'blur(4px)',
    }
  }
  // scroll down: rise from below; scroll up: come from above
  return {
    opacity: 0,
    y: direction === 'down' ? 40 : -40,
    filter: 'blur(8px)',
  }
}

function exitTo(variant: VariantName, direction: 'down' | 'up'): Pose {
  if (variant === 'fadeScale') {
    return {
      opacity: 0,
      scale: 0.94,
      y: direction === 'down' ? -32 : 32,
      filter: 'blur(6px)',
    }
  }
  if (variant === 'slideRight') {
    return {
      opacity: 0,
      x: direction === 'down' ? 28 : -28,
      filter: 'blur(4px)',
    }
  }
  // scroll down: continue upward out; scroll up: continue downward out
  return {
    opacity: 0,
    y: direction === 'down' ? -40 : 40,
    filter: 'blur(8px)',
  }
}

const shown: Record<VariantName, Pose> = {
  fadeUp: { opacity: 1, y: 0, filter: 'blur(0px)' },
  fadeScale: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
  slideRight: { opacity: 1, x: 0, filter: 'blur(0px)' },
}

export function AnimatedSection({
  children,
  className = '',
  delay = 0,
  variant = 'fadeUp',
}: Props) {
  const reduce = useReducedMotion()
  const { direction } = useScrollDirection()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.2, margin: '0px 0px -8% 0px' })
  const wasInView = useRef(false)
  const [pose, setPose] = useState<Pose>(() => enterFrom(variant, 'down'))

  useEffect(() => {
    if (reduce) return

    if (inView && !wasInView.current) {
      // Entering viewport — apply enter pose, then animate to visible
      setPose(enterFrom(variant, direction))
      let id2 = 0
      const id1 = requestAnimationFrame(() => {
        id2 = requestAnimationFrame(() => setPose(shown[variant]))
      })
      wasInView.current = true
      return () => {
        cancelAnimationFrame(id1)
        cancelAnimationFrame(id2)
      }
    }

    if (!inView && wasInView.current) {
      // Leaving viewport — reverse travel
      setPose(exitTo(variant, direction))
      wasInView.current = false
    }
  }, [inView, direction, variant, reduce])

  if (reduce) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={enterFrom(variant, 'down')}
      animate={pose}
      transition={{
        duration: duration.slow,
        delay: inView ? delay : 0,
        ease: easeOutExpo,
      }}
      style={{ willChange: 'transform, opacity, filter' }}
    >
      {children}
    </motion.div>
  )
}
