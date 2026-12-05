import { useMemo, useRef, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type JumpingTextProps = {
  text: string
  className?: string
  style?: CSSProperties
  as?: 'span' | 'div'
}

const JUMP = 1.14
const TILT = 7
const STAGGER = 0.035

function makeTilts(chars: string[]) {
  return chars.map((ch) => (ch.trim() ? (Math.random() * 2 - 1) * TILT : 0))
}

/** two26-style letter jump on hover / focus */
export function JumpingText({
  text,
  className = '',
  style,
  as = 'span',
}: JumpingTextProps) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(false)
  const chars = useMemo(() => Array.from(text), [text])
  const tiltsRef = useRef<number[]>(makeTilts(chars))

  const activate = () => {
    tiltsRef.current = makeTilts(chars)
    setActive(true)
  }

  const deactivate = () => setActive(false)
  const Tag = as

  if (reduce) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    )
  }

  return (
    <Tag
      className={`jumping-text ${className}`.trim()}
      style={style}
      aria-hidden
      onMouseEnter={activate}
      onMouseLeave={deactivate}
      onFocus={activate}
      onBlur={deactivate}
    >
      {chars.map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className="jumping-text__char"
          aria-hidden
          animate={
            active
              ? { scale: JUMP, rotate: tiltsRef.current[i] ?? 0 }
              : { scale: 1, rotate: 0 }
          }
          transition={
            active
              ? {
                  type: 'spring',
                  bounce: 0.55,
                  duration: 0.38,
                  delay: i * STAGGER,
                }
              : {
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                  delay: i * 0.012,
                }
          }
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </Tag>
  )
}
