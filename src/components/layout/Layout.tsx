import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { BackToTop } from './BackToTop'
import { WhatsAppFloat } from './WhatsAppFloat'
import { ScrollToTop } from './ScrollToTop'
import { PageTransition } from '@/components/ui/PageTransition'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { TextCursor } from '@/components/ui/TextCursor'
import { loadCalendlyAssets } from '@/lib/calendly'

export function Layout() {
  useEffect(() => {
    const prefetch = () => {
      void loadCalendlyAssets().catch(() => {
        // Non-blocking: popup path still retries / falls back
      })
    }

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(prefetch, { timeout: 4000 })
      return () => w.cancelIdleCallback?.(id)
    }

    const timer = window.setTimeout(prefetch, 1800)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <TextCursor />
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <main>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppFloat />
    </>
  )
}
