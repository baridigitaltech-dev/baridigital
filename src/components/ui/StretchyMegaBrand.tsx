import { useEffect, useRef, type RefObject } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion'

type StretchyMegaBrandProps = {
  text?: string
  className?: string
  /** Scroll range target — typically the footer element */
  scrollTarget?: RefObject<HTMLElement | null>
}

const SQUASH = 0.15
const PULL = 1.15
const PULL_BACK = 0.95
const SPEED = 1500
const SPEED_MAX = 0.25
const MAX_STRETCH = 1.4
const LET_GO = 0.9
const NARROW = 0.05

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

function getScrollY() {
  return (
    window.scrollY ||
    window.pageYOffset ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0
  )
}

/**
 * two26.studio-style stretchy footer wordmark:
 * starts squashed, pulls with scroll, elastically settles near the end.
 */
export function StretchyMegaBrand({
  text = 'Bari Digital',
  className = '',
  scrollTarget,
}: StretchyMegaBrandProps) {
  const reduce = useReducedMotion()
  const localRef = useRef<HTMLDivElement>(null)
  const releasedRef = useRef(false)
  const lastYRef = useRef(0)
  const lastTRef = useRef(
    typeof performance !== 'undefined' ? performance.now() : 0,
  )
  const velocityRef = useRef(0)
  const rafRef = useRef(0)
  const activeRef = useRef(true)

  const scaleY = useMotionValue(reduce ? 1 : SQUASH)
  const scaleX = useMotionValue(1)

  useEffect(() => {
    if (reduce) {
      scaleY.set(1)
      scaleX.set(1)
      return
    }

    activeRef.current = true
    lastYRef.current = getScrollY()
    lastTRef.current = performance.now()

    const resolveTarget = () =>
      scrollTarget?.current ??
      localRef.current?.closest('footer') ??
      localRef.current

    const measureProgress = () => {
      const target = resolveTarget()
      if (!target) return 0

      const rect = target.getBoundingClientRect()
      const vh = window.innerHeight || 1
      // 0 when footer top hits viewport bottom; 1 when footer bottom hits viewport bottom
      const start = vh
      const end = vh - rect.height
      const range = start - end || 1
      return clamp((start - rect.top) / range, 0, 1)
    }

    const apply = (progress: number) => {
      if (progress <= 0.02) {
        if (releasedRef.current || scaleY.get() > SQUASH + 0.02) {
          releasedRef.current = false
          animate(scaleY, SQUASH, { duration: 0.25, ease: 'easeOut' })
          animate(scaleX, 1, { duration: 0.25, ease: 'easeOut' })
        } else {
          scaleY.set(SQUASH)
          scaleX.set(1)
        }
        return
      }

      if (releasedRef.current) return

      if (progress >= LET_GO) {
        releasedRef.current = true
        animate(scaleY, 1, {
          type: 'spring',
          bounce: 0.55,
          duration: 1.4,
        })
        animate(scaleX, 1, {
          type: 'spring',
          bounce: 0.35,
          duration: 1.1,
        })
        return
      }

      const goingDown = velocityRef.current >= 0
      const speedBoost = goingDown
        ? Math.min(Math.abs(velocityRef.current) / SPEED, SPEED_MAX)
        : 0
      const pull = goingDown ? PULL : PULL_BACK
      const targetScale = Math.min(
        MAX_STRETCH,
        SQUASH + progress * pull + speedBoost,
      )

      animate(scaleY, targetScale, {
        duration: 0.1,
        ease: 'easeOut',
      })

      const narrow =
        targetScale > 1
          ? Math.max(1 - (targetScale - 1) * NARROW * 8, 0.86)
          : 1
      animate(scaleX, narrow, {
        duration: 0.1,
        ease: 'easeOut',
      })
    }

    const loop = () => {
      if (!activeRef.current) return

      const y = getScrollY()
      const now = performance.now()
      const dt = Math.max(now - lastTRef.current, 1) / 1000
      velocityRef.current = (y - lastYRef.current) / dt
      lastYRef.current = y
      lastTRef.current = now

      apply(measureProgress())
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)

    return () => {
      activeRef.current = false
      cancelAnimationFrame(rafRef.current)
    }
  }, [reduce, scaleX, scaleY, scrollTarget])

  return (
    <div ref={localRef} className={`footer-mega-wrap ${className}`.trim()}>
      <div className="footer-mega-stage">
        <i className="footer-mega-shadow" aria-hidden />
        <motion.p
          className="footer-mega-brand select-none font-display font-extrabold uppercase text-white"
          aria-label={text}
          style={{
            scaleX,
            scaleY,
            transformOrigin: '50% 100%',
          }}
        >
          {text}
        </motion.p>
      </div>
    </div>
  )
}
