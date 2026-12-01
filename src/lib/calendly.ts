import { siteConfig } from '@/data/site'

const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js'
const CSS_HREF = 'https://assets.calendly.com/assets/external/widget.css'

export const CALENDLY_URL = siteConfig.calendlyUrl

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void
      initInlineWidget: (options: {
        url: string
        parentElement: HTMLElement
        resize?: boolean
      }) => void
    }
  }
}

let loadPromise: Promise<void> | null = null

function ensureStylesheet() {
  if (document.querySelector(`link[data-calendly-css="true"]`)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = CSS_HREF
  link.setAttribute('data-calendly-css', 'true')
  document.head.appendChild(link)
}

/** Load Calendly assets once. Safe to call repeatedly. */
export function loadCalendlyAssets(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()
  if (window.Calendly?.initPopupWidget) return Promise.resolve()
  if (loadPromise) return loadPromise

  loadPromise = new Promise<void>((resolve, reject) => {
    ensureStylesheet()

    const existing = document.querySelector(
      `script[data-calendly-script="true"]`,
    ) as HTMLScriptElement | null

    if (existing) {
      if (window.Calendly?.initPopupWidget) {
        resolve()
        return
      }
      const onLoad = () => resolve()
      const onError = () => {
        loadPromise = null
        reject(new Error('Failed to load Calendly script'))
      }
      existing.addEventListener('load', onLoad, { once: true })
      existing.addEventListener('error', onError, { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.setAttribute('data-calendly-script', 'true')
    script.onload = () => resolve()
    script.onerror = () => {
      loadPromise = null
      reject(new Error('Failed to load Calendly script'))
    }
    document.body.appendChild(script)
  })

  return loadPromise
}

function openFallback(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

/** Open the official Calendly popup; falls back to a new tab if needed. */
export async function openCalendlyPopup(url: string = CALENDLY_URL): Promise<boolean> {
  try {
    await loadCalendlyAssets()
    if (window.Calendly?.initPopupWidget) {
      window.Calendly.initPopupWidget({ url })
      return true
    }
  } catch {
    // fall through to new-tab fallback
  }
  openFallback(url)
  return false
}
