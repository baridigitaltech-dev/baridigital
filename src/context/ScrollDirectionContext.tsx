import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type ScrollDirection = 'down' | 'up'

type Value = {
  direction: ScrollDirection
}

const ScrollDirectionContext = createContext<Value>({ direction: 'down' })

export function ScrollDirectionProvider({ children }: { children: ReactNode }) {
  const [direction, setDirection] = useState<ScrollDirection>('down')

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      const y = window.scrollY
      const delta = y - lastY
      if (Math.abs(delta) > 4) {
        setDirection(delta > 0 ? 'down' : 'up')
        lastY = y
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const value = useMemo(() => ({ direction }), [direction])

  return (
    <ScrollDirectionContext.Provider value={value}>{children}</ScrollDirectionContext.Provider>
  )
}

export function useScrollDirection() {
  return useContext(ScrollDirectionContext)
}
