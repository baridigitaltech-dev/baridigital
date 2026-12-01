import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { duration, easeOutExpo, springSnappy } from '@/lib/motion'

export function WhatsAppFloat() {
  const reduce = useReducedMotion()
  const href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    'Hello Bari Digital, I would like to discuss a project.',
  )}`

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="safe-fab fixed right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.4)] sm:right-5 md:right-8"
      initial={reduce ? false : { opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={reduce ? { duration: duration.fast } : { ...springSnappy, delay: 0.6 }}
      whileHover={reduce ? undefined : { scale: 1.1, y: -3 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
    >
      {!reduce && (
        <motion.span
          className="absolute inset-0 rounded-full bg-[#25D366]"
          animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: easeOutExpo }}
          aria-hidden
        />
      )}
      <MessageCircle size={22} className="relative" />
    </motion.a>
  )
}
