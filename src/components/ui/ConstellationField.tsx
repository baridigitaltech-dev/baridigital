import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '@/context/ThemeContext'

type Star = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  pulse: number
  pulseSpeed: number
  /** short trail points for disperse streaks */
  trail: { x: number; y: number }[]
}

const LINK_DIST = 155
const CURSOR_LINK = 210
const CURSOR_ATTRACT = 260
const DISPERSE_RADIUS = 280
const DISPERSE_FORCE = 5.5 * 1.3 // 30% faster disperse kick
const ATTRACT_COOLDOWN_MS = 850
const DISPERSE_MAX_SPEED = 3.2 * 1.3
const DISPERSE_MOVE_SCALE = 0.55 * 1.3 // 30% faster while scattering

function themeColors(theme: 'dark' | 'light') {
  if (theme === 'light') {
    return {
      star: 'rgba(202, 138, 4, 0.7)',
      starCore: 'rgba(234, 179, 8, 0.95)',
      line: 'rgba(250, 204, 21, 0.45)',
      cursorLine: 'rgba(234, 179, 8, 0.55)',
      trail: 'rgba(253, 224, 71, 0.55)',
      glow: 'rgba(250, 204, 21, 0.18)',
      ring: 'rgba(202, 138, 4, 0.5)',
    }
  }
  return {
    star: 'rgba(255, 236, 160, 0.85)',
    starCore: 'rgba(255, 224, 102, 1)',
    line: 'rgba(255, 236, 150, 0.42)',
    cursorLine: 'rgba(255, 224, 102, 0.55)',
    trail: 'rgba(255, 240, 170, 0.5)',
    glow: 'rgba(255, 236, 150, 0.14)',
    ring: 'rgba(255, 236, 150, 0.45)',
  }
}

function createStarsOutsideHole(
  w: number,
  h: number,
  count: number,
  hole: { cx: number; cy: number; r: number } | null,
): Star[] {
  const stars: Star[] = []
  let guard = 0
  while (stars.length < count && guard < count * 12) {
    guard += 1
    const x = Math.random() * w
    const y = Math.random() * h
    if (hole) {
      const d = Math.hypot(x - hole.cx, y - hole.cy)
      if (d < hole.r + 8) continue
    }
    stars.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 2.4 + 1.1,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.012 + Math.random() * 0.022,
      trail: [],
    })
  }
  return stars
}

type Props = {
  className?: string
  /** CSS selector for area to keep clear (e.g. the hero globe) */
  excludeSelector?: string
}

/** Big hero constellation that stays outside the globe */
export function ConstellationField({
  className = '',
  excludeSelector = '.hero-orbit-stage',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { theme } = useTheme()

  useEffect(() => {
    if (reduce) return

    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const finePointer = window.matchMedia('(pointer: fine)').matches

    let w = 0
    let h = 0
    let dpr = 1
    let stars: Star[] = []
    let raf = 0
    let visible = true
    let hole: { cx: number; cy: number; r: number } | null = null
    let attractPausedUntil = 0

    const mouse = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      active: false,
    }

    const readHole = () => {
      if (!excludeSelector) {
        hole = null
        return
      }
      const el = document.querySelector(excludeSelector)
      if (!el) {
        hole = null
        return
      }
      const wr = wrap.getBoundingClientRect()
      const er = el.getBoundingClientRect()
      hole = {
        cx: er.left - wr.left + er.width / 2,
        cy: er.top - wr.top + er.height / 2,
        r: Math.min(er.width, er.height) * 0.42,
      }
    }

    const pushOutOfHole = (s: Star) => {
      if (!hole) return
      const dx = s.x - hole.cx
      const dy = s.y - hole.cy
      const dist = Math.hypot(dx, dy) || 0.001
      if (dist < hole.r) {
        const nx = dx / dist
        const ny = dy / dist
        s.x = hole.cx + nx * (hole.r + 4)
        s.y = hole.cy + ny * (hole.r + 4)
        s.vx += nx * 0.35
        s.vy += ny * 0.35
      }
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = wrap.getBoundingClientRect()
      w = Math.max(1, Math.floor(rect.width))
      h = Math.max(1, Math.floor(rect.height))
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      readHole()
      const area = w * h
      // Fewer stars for a cleaner hero constellation
      const count = area < 280_000 ? 28 : area < 700_000 ? 42 : 58
      stars = createStarsOutsideHole(w, h, count, hole)
    }

    const localPoint = (e: { clientX: number; clientY: number }) => {
      const rect = wrap.getBoundingClientRect()
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        inside:
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom,
      }
    }

    const onMove = (e: MouseEvent | PointerEvent) => {
      if (!finePointer) return
      const p = localPoint(e)
      if (!p.inside) {
        mouse.active = false
        mouse.tx = -9999
        mouse.ty = -9999
        return
      }

      if (hole) {
        const d = Math.hypot(p.x - hole.cx, p.y - hole.cy)
        if (d < hole.r) {
          mouse.active = false
          mouse.tx = -9999
          mouse.ty = -9999
          return
        }
      }

      mouse.tx = p.x
      mouse.ty = p.y
      mouse.active = true
    }

    const disperseAt = (cx: number, cy: number) => {
      attractPausedUntil = performance.now() + ATTRACT_COOLDOWN_MS
      mouse.active = false

      for (const s of stars) {
        const dx = s.x - cx
        const dy = s.y - cy
        const dist = Math.hypot(dx, dy) || 0.001
        if (dist > DISPERSE_RADIUS) continue

        const falloff = 1 - dist / DISPERSE_RADIUS
        const nx = dx / dist
        const ny = dy / dist
        // Soft outward push — slow drift, not a hard burst
        const kick = DISPERSE_FORCE * (0.35 + falloff * 0.75)
        s.vx += nx * kick + (Math.random() - 0.5) * 0.9
        s.vy += ny * kick + (Math.random() - 0.5) * 0.9
        // Cap speed so disperse stays controlled (30% faster than soft baseline)
        const speed = Math.hypot(s.vx, s.vy)
        if (speed > DISPERSE_MAX_SPEED) {
          s.vx = (s.vx / speed) * DISPERSE_MAX_SPEED
          s.vy = (s.vy / speed) * DISPERSE_MAX_SPEED
        }
        s.trail = [{ x: s.x, y: s.y }]
      }
    }

    const onClick = (e: MouseEvent) => {
      const p = localPoint(e)
      if (!p.inside) return

      // Ignore clicks on real UI controls
      const target = e.target
      if (
        target instanceof Element &&
        target.closest('a, button, input, textarea, select, label, [role="button"]')
      ) {
        return
      }

      // Don't disperse from clicks deep inside the globe
      if (hole && Math.hypot(p.x - hole.cx, p.y - hole.cy) < hole.r * 0.75) {
        return
      }

      // Prefer disperse from gather center (cursor) if stars are clustered nearby
      const originX = mouse.x > -1000 ? mouse.x : p.x
      const originY = mouse.y > -1000 ? mouse.y : p.y
      disperseAt(originX, originY)
    }

    const onLeave = () => {
      mouse.active = false
      mouse.tx = -9999
      mouse.ty = -9999
    }

    const onVisibility = () => {
      visible = document.visibilityState === 'visible'
    }

    const draw = () => {
      if (!visible) {
        raf = requestAnimationFrame(draw)
        return
      }

      readHole()
      const colors = themeColors(theme)
      const now = performance.now()
      const canAttract = now >= attractPausedUntil

      mouse.x += (mouse.tx - mouse.x) * 0.2
      mouse.y += (mouse.ty - mouse.y) * 0.2

      ctx.clearRect(0, 0, w, h)

      if (mouse.active && canAttract) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220)
        g.addColorStop(0, colors.glow)
        g.addColorStop(1, 'transparent')
        ctx.fillStyle = g
        ctx.fillRect(mouse.x - 220, mouse.y - 220, 440, 440)

        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 9, 0, Math.PI * 2)
        ctx.strokeStyle = colors.ring
        ctx.lineWidth = 1.2
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 2.4, 0, Math.PI * 2)
        ctx.fillStyle = colors.starCore
        ctx.fill()
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        s.pulse += s.pulseSpeed

        // Trail history (light yellow streaks while dispersing)
        if (s.trail.length > 0 || Math.hypot(s.vx, s.vy) > 1.6) {
          s.trail.unshift({ x: s.x, y: s.y })
          if (s.trail.length > 6) s.trail.length = 6
        } else if (s.trail.length) {
          s.trail.length = 0
        }

        // Slightly slower than normal drift while dispersing, but 30% faster than before
        const disperseSlow = !canAttract ? DISPERSE_MOVE_SCALE : 1
        s.x += s.vx * disperseSlow
        s.y += s.vy * disperseSlow
        pushOutOfHole(s)

        if (mouse.active && canAttract) {
          const dx = mouse.x - s.x
          const dy = mouse.y - s.y
          const dist = Math.hypot(dx, dy)
          if (dist < CURSOR_ATTRACT && dist > 1) {
            const force = (1 - dist / CURSOR_ATTRACT) * 0.055
            s.vx += dx * force * 0.028
            s.vy += dy * force * 0.028
          }
        }

        // Soft damping so disperse drifts out gently
        const speed = Math.hypot(s.vx, s.vy)
        s.vx *= speed > 2.2 ? 0.965 : 0.988
        s.vy *= speed > 2.2 ? 0.965 : 0.988

        if (s.x < -12) s.x = w + 12
        if (s.x > w + 12) s.x = -12
        if (s.y < -12) s.y = h + 12
        if (s.y > h + 12) s.y = -12
        pushOutOfHole(s)

        // Light-yellow trails
        if (s.trail.length > 1) {
          ctx.beginPath()
          ctx.moveTo(s.trail[0].x, s.trail[0].y)
          for (let t = 1; t < s.trail.length; t++) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y)
          }
          ctx.strokeStyle = colors.trail
          ctx.globalAlpha = 0.55
          ctx.lineWidth = 1.4
          ctx.lineCap = 'round'
          ctx.stroke()
          ctx.globalAlpha = 1
        }

        const twinkle = 0.55 + Math.sin(s.pulse) * 0.45

        for (let j = i + 1; j < stars.length; j++) {
          const o = stars[j]
          const dx = s.x - o.x
          const dy = s.y - o.y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK_DIST) {
            if (hole) {
              const midX = (s.x + o.x) / 2
              const midY = (s.y + o.y) / 2
              if (Math.hypot(midX - hole.cx, midY - hole.cy) < hole.r * 0.85) {
                continue
              }
            }
            ctx.beginPath()
            ctx.moveTo(s.x, s.y)
            ctx.lineTo(o.x, o.y)
            ctx.strokeStyle = colors.line
            ctx.globalAlpha = (1 - dist / LINK_DIST) * 0.95
            ctx.lineWidth = 1.15
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }

        if (mouse.active && canAttract) {
          const dx = s.x - mouse.x
          const dy = s.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < CURSOR_LINK) {
            ctx.beginPath()
            ctx.moveTo(s.x, s.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = colors.cursorLine
            ctx.globalAlpha = (1 - dist / CURSOR_LINK) * 0.95
            ctx.lineWidth = 1.25
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r * twinkle, 0, Math.PI * 2)
        ctx.fillStyle = s.r > 2 ? colors.starCore : colors.star
        ctx.globalAlpha = 0.45 + twinkle * 0.55
        ctx.fill()
        ctx.globalAlpha = 1
      }

      if (hole) {
        ctx.save()
        ctx.globalCompositeOperation = 'destination-out'
        ctx.beginPath()
        ctx.arc(hole.cx, hole.cy, hole.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('click', onClick)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduce, theme, excludeSelector])

  if (reduce) return null

  return (
    <div
      ref={wrapRef}
      className={`constellation-field constellation-field--contained ${className}`.trim()}
      aria-hidden
    >
      <canvas ref={canvasRef} />
    </div>
  )
}
