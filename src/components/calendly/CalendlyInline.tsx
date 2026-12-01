import { useEffect, useRef, useState } from 'react'
import { CALENDLY_URL, loadCalendlyAssets } from '@/lib/calendly'
import { CalendlyFallbackLink } from '@/components/calendly/CalendlyButton'

type Props = {
  url?: string
  /** Desktop height in px */
  height?: number
  className?: string
}

export function CalendlyInline({
  url = CALENDLY_URL,
  height = 720,
  className = '',
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    let cancelled = false

    async function mount() {
      try {
        await loadCalendlyAssets()
        if (cancelled || !containerRef.current || !window.Calendly?.initInlineWidget) {
          if (!cancelled) setFailed(true)
          return
        }

        containerRef.current.innerHTML = ''
        window.Calendly.initInlineWidget({
          url,
          parentElement: containerRef.current,
          resize: true,
        })
        if (!cancelled) setReady(true)
      } catch {
        if (!cancelled) setFailed(true)
      }
    }

    void mount()
    return () => {
      cancelled = true
      if (containerRef.current) containerRef.current.innerHTML = ''
    }
  }, [url])

  const resolvedHeight = mobile ? Math.min(height, 620) : height

  return (
    <div className={`min-w-0 w-full ${className}`}>
      {!ready && !failed && (
        <div
          className="flex items-center justify-center rounded-2xl border border-border bg-card/60 px-4 text-center text-sm text-text-muted"
          style={{ minHeight: Math.min(resolvedHeight, 360) }}
        >
          Loading booking calendar…
        </div>
      )}

      {failed && (
        <div className="rounded-2xl border border-border bg-card p-5 text-center sm:p-6">
          <p className="text-sm text-text-muted">
            The inline calendar could not load. You can still book a meeting in a new tab.
          </p>
          <CalendlyFallbackLink className="mt-4 inline-flex text-sm font-semibold text-cyan hover:text-electric">
            Open Calendly booking page
          </CalendlyFallbackLink>
        </div>
      )}

      <div
        ref={containerRef}
        className={`calendly-inline-host w-full overflow-hidden rounded-2xl ${failed ? 'hidden' : ''}`}
        style={{ minWidth: 0, height: resolvedHeight }}
        aria-label="Calendly booking calendar"
      />
    </div>
  )
}
