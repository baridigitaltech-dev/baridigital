import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { duration, easeOutExpo, springSnappy } from '@/lib/motion'

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="safe-fab-stack fixed right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-soft hover:bg-cyan hover:text-text sm:right-5 md:right-8"
          initial={reduce ? false : { opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={reduce ? { duration: duration.fast } : springSnappy}
          whileHover={reduce ? undefined : { y: -3 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, -2, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: easeOutExpo }}
          >
            <ArrowUp size={18} />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
