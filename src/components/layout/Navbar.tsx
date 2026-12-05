import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { CalendlyButton } from '@/components/calendly/CalendlyButton'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useTheme } from '@/context/ThemeContext'
import { navLinks } from '@/data/site'
import { duration, easeOutExpo, navItem, staggerFast } from '@/lib/motion'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { theme } = useTheme()
  const reduce = useReducedMotion()
  const isHome = location.pathname === '/'
  const overDarkHero = isHome && !scrolled && !open && theme === 'dark'

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('nav-lock', open)
    return () => document.body.classList.remove('nav-lock')
  }, [open])

  const solid = scrolled || !isHome || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        solid
          ? 'border-b border-[color:var(--nav-border)] bg-[color:var(--nav-bg)] shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl'
          : 'border-b border-transparent bg-gradient-to-b from-black/30 via-black/8 to-transparent backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-4 md:gap-4 md:px-6 lg:px-8">
        <div className="min-w-0 shrink">
          <Logo size="md" className="max-w-[min(100%,11.5rem)] sm:max-w-none" />
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                `nav-link group relative px-3 py-2 text-sm font-medium rounded-lg outline-none ${
                  isActive
                    ? 'nav-link--active text-white'
                    : overDarkHero
                      ? 'text-white/75'
                      : 'text-text-muted'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <motion.span
                    className="relative z-[1] inline-block"
                    whileHover={
                      reduce
                        ? undefined
                        : { y: -1, transition: { duration: 0.22, ease: easeOutExpo } }
                    }
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                  >
                    {link.label}
                  </motion.span>

                  {/* Soft hover wash */}
                  <span
                    className={`pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                      overDarkHero ? 'bg-white/8' : 'bg-card/70'
                    }`}
                    aria-hidden
                  />

                  {/* Active underline */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-white via-[#f6e27a] to-white"
                      transition={{ duration: duration.base, ease: easeOutExpo }}
                    />
                  )}

                  {/* Hover underline (inactive links) */}
                  {!isActive && (
                    <span
                      className="pointer-events-none absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#fff4c2] via-[#d4af37] to-[#fff4c2] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                      aria-hidden
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button to="/contact" variant="outline" size="sm">
            Let&apos;s Talk
          </Button>
          <CalendlyButton variant="gold" size="sm">
            Schedule a Meeting
          </CalendlyButton>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <CalendlyButton
            variant="gold"
            size="sm"
            showIcon
            className="!px-2.5 !py-2 text-[0.72rem] sm:!px-3.5 sm:text-sm"
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Schedule</span>
          </CalendlyButton>
          <ThemeToggle />
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${
              overDarkHero
                ? 'border-white/20 text-white bg-card/5'
                : 'border-border text-text bg-card/70'
            }`}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                initial={reduce ? false : { opacity: 0, rotate: -40, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 40, scale: 0.8 }}
                transition={{ duration: duration.fast, ease: easeOutExpo }}
                className="inline-flex"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="overflow-hidden lg:hidden"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easeOutExpo }}
          >
            <div className="safe-pb max-h-[min(85dvh,640px)] overflow-y-auto border-t border-border bg-card/98 px-4 py-4 shadow-soft backdrop-blur-xl">
              <motion.nav
                className="flex flex-col gap-1"
                aria-label="Mobile"
                variants={staggerFast}
                initial={reduce ? false : 'hidden'}
                animate="show"
              >
                {navLinks.map((link) => (
                  <motion.div key={link.href} variants={navItem}>
                    <Link
                      to={link.href}
                      className="block rounded-xl px-3 py-3.5 text-base font-medium text-text transition-all duration-300 hover:translate-x-1 hover:bg-bg-secondary hover:text-[#d4af37] active:bg-bg-secondary"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div variants={navItem} className="mt-3 grid gap-2">
                  <CalendlyButton variant="gold" className="w-full" onClick={() => setOpen(false)}>
                    Schedule a Meeting
                  </CalendlyButton>
                  <Button to="/contact" variant="outline" className="w-full">
                    Let&apos;s Talk
                  </Button>
                </motion.div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
