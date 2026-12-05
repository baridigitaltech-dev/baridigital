import { useEffect } from 'react'

const TEXT_SELECTOR =
  'p, h1, h2, h3, h4, h5, h6, a, button, label, li, span, strong, em, blockquote, figcaption, td, th, summary'

function isTextTarget(el: Element | null): boolean {
  if (!el || !(el instanceof Element)) return false
  if (el.closest('.text-cursor, canvas, input, textarea, select, [contenteditable="true"]')) {
    return false
  }
  const hit = el.closest(TEXT_SELECTOR)
  if (!hit) return false
  return (hit.textContent || '').replace(/\s+/g, ' ').trim().length > 0
}

/**
 * Normal system cursor stays visible.
 * Extra gold/blue ring follows the mouse and expands on text hover.
 */
export function TextCursor() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const wrap = document.createElement('div')
    wrap.className = 'text-cursor'
    wrap.setAttribute('aria-hidden', 'true')

    const ring = document.createElement('div')
    ring.className = 'text-cursor__ring'

    const dot = document.createElement('div')
    dot.className = 'text-cursor__dot'

    wrap.append(ring, dot)
    document.body.appendChild(wrap)

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let onText = false
    let raf = 0

    // Place initially so first paint isn't off-screen
    dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`

    const paint = () => {
      rx += (x - rx) * 0.3
      ry += (y - ry) * 0.3

      const ringScale = onText ? 2.45 : 1
      const dotScale = onText ? 0.5 : 1

      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${dotScale})`
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${ringScale})`
      wrap.classList.toggle('is-text', onText)

      raf = requestAnimationFrame(paint)
    }

    const onMove = (e: MouseEvent | PointerEvent) => {
      x = e.clientX
      y = e.clientY
      wrap.classList.add('is-on')

      const stack = document.elementsFromPoint(e.clientX, e.clientY)
      const target =
        (stack.find((n) => n instanceof Element && !n.closest('.text-cursor')) as
          | Element
          | undefined) ?? null
      onText = isTextTarget(target)
    }

    const onLeave = () => {
      wrap.classList.remove('is-on', 'is-text')
      onText = false
    }

    // mousemove is more reliable across browsers than pointermove alone
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(paint)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      wrap.remove()
    }
  }, [])

  return null
}
