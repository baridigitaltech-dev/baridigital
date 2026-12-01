import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  /** Amplitude in px */
  y?: number
  duration?: number
  delay?: number
}

/** Gentle continuous float — for glows, badges, FABs */
export function SoftFloat({
  children,
  className = '',
  y = 8,
  duration = 4.5,
  delay = 0,
}: Props) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -y, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}
