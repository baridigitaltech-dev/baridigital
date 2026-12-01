import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useScrollDirection } from '@/context/ScrollDirectionContext'
import { duration, easeOutExpo } from '@/lib/motion'

type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  children,
}: Props) {
  const reduce = useReducedMotion()
  const { direction } = useScrollDirection()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3, margin: '0px 0px -8% 0px' })
  const wasInView = useRef(false)
  const [y, setY] = useState(24)
  const [visible, setVisible] = useState(false)
  const center = align === 'center'

  useEffect(() => {
    if (reduce) return
    if (inView && !wasInView.current) {
      setY(direction === 'down' ? 24 : -24)
      const id = requestAnimationFrame(() => setVisible(true))
      wasInView.current = true
      return () => cancelAnimationFrame(id)
    }
    if (!inView && wasInView.current) {
      setY(direction === 'down' ? -24 : 24)
      setVisible(false)
      wasInView.current = false
    }
  }, [inView, direction, reduce])

  if (reduce) {
    return (
      <div
        ref={ref}
        className={`max-w-3xl ${center ? 'mx-auto text-center' : 'text-left'} mb-8 sm:mb-12 md:mb-16`}
      >
        {eyebrow && (
          <p
            className={`mb-3 inline-flex items-center gap-2 font-mono-label text-[0.62rem] sm:text-[0.68rem] ${
              light ? 'text-purple' : 'text-cyan'
            }`}
          >
            <span className="h-px w-3 bg-current opacity-70 sm:w-4" />
            {eyebrow}
            <span className="h-px w-3 bg-current opacity-70 sm:w-4" />
          </p>
        )}
        <h2
          className={`text-balance text-[1.7rem] font-bold leading-[1.15] tracking-[-0.03em] sm:text-3xl md:text-4xl lg:text-[2.85rem] ${
            light ? 'text-white' : 'text-text'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg ${
              light ? 'text-white/70' : 'text-text-muted'
            }`}
          >
            {description}
          </p>
        )}
        {children}
        <div className={`glow-line mt-5 w-20 sm:mt-7 sm:w-28 ${center ? 'mx-auto' : ''}`} aria-hidden />
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={`max-w-3xl ${center ? 'mx-auto text-center' : 'text-left'} mb-8 sm:mb-12 md:mb-16`}
    >
      {eyebrow && (
        <motion.p
          className={`mb-3 inline-flex items-center gap-2 font-mono-label text-[0.62rem] sm:text-[0.68rem] ${
            light ? 'text-purple' : 'text-cyan'
          }`}
          initial={false}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
          transition={{ duration: duration.base, ease: easeOutExpo }}
        >
          <span className="h-px w-3 bg-current opacity-70 sm:w-4" />
          {eyebrow}
          <span className="h-px w-3 bg-current opacity-70 sm:w-4" />
        </motion.p>
      )}
      <motion.h2
        className={`text-balance text-[1.7rem] font-bold leading-[1.15] tracking-[-0.03em] sm:text-3xl md:text-4xl lg:text-[2.85rem] ${
          light ? 'text-white' : 'text-text'
        }`}
        initial={false}
        animate={
          visible
            ? { opacity: 1, y: 0, filter: 'blur(0px)' }
            : { opacity: 0, y: y * 1.15, filter: 'blur(6px)' }
        }
        transition={{ duration: duration.slow, delay: visible ? 0.05 : 0, ease: easeOutExpo }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base md:text-lg ${
            light ? 'text-white/70' : 'text-text-muted'
          }`}
          initial={false}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
          transition={{ duration: duration.slow, delay: visible ? 0.1 : 0, ease: easeOutExpo }}
        >
          {description}
        </motion.p>
      )}
      {children}
      <motion.div
        className={`glow-line mt-5 w-20 sm:mt-7 sm:w-28 ${center ? 'mx-auto' : ''}`}
        aria-hidden
        initial={false}
        animate={visible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: duration.slow, delay: visible ? 0.16 : 0, ease: easeOutExpo }}
        style={{ originX: center ? 0.5 : 0 }}
      />
    </div>
  )
}
