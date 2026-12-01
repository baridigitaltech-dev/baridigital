import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useScrollDirection } from '@/context/ScrollDirectionContext'
import { duration, easeOutExpo } from '@/lib/motion'

type Props = {
  children: ReactNode
  className?: string
  fast?: boolean
}

export function StaggerGrid({ children, className = '', fast = false }: Props) {
  const reduce = useReducedMotion()
  const { direction } = useScrollDirection()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.12, margin: '0px 0px -8% 0px' })
  const [active, setActive] = useState(false)

  useEffect(() => {
    setActive(inView)
  }, [inView])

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
      initial="hidden"
      animate={active ? 'show' : 'hidden'}
      custom={direction}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: fast ? 0.04 : 0.07,
            delayChildren: fast ? 0.03 : 0.05,
            staggerDirection: direction === 'down' ? 1 : -1,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  const { direction } = useScrollDirection()

  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      custom={direction}
      variants={{
        hidden: (dir: 'down' | 'up' = 'down') => ({
          opacity: 0,
          // scroll down: from/to below; scroll up: from/to above (reverse)
          y: dir === 'down' ? 34 : -34,
          scale: 0.985,
          filter: 'blur(4px)',
        }),
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          transition: { duration: duration.slow, ease: easeOutExpo },
        },
      }}
      whileHover={{
        y: -6,
        transition: { duration: duration.fast, ease: easeOutExpo },
      }}
      whileTap={{ scale: 0.985, transition: { duration: duration.instant, ease: easeOutExpo } }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}
