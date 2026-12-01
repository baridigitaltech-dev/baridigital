import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useTheme } from '@/context/ThemeContext'
import { navLinks } from '@/data/site'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { theme } = useTheme()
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

  const solid = scrolled || !isHome || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        solid
          ? 'border-b border-[color:var(--nav-border)] bg-[color:var(--nav-bg)] shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-2xl'
          : 'border-b border-transparent bg-gradient-to-b from-black/35 via-black/10 to-transparent backdrop-blur-[3px]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 md:gap-4 md:px-6 lg:px-8">
        <Logo size="md" />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                `relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-cyan'
                    : overDarkHero
                      ? 'text-white/80 hover:text-white hover:bg-card/10'
                      : 'text-text-muted hover:text-text hover:bg-card/70'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-electric to-purple" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button to="/contact" variant="gold" size="sm">
            Let&apos;s Talk
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-300 ${
              overDarkHero
                ? 'border-white/20 text-white bg-card/5'
                : 'border-border text-text bg-card/70'
            }`}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-border bg-card/95 px-4 py-4 shadow-soft backdrop-blur-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="rounded-xl px-3 py-3 text-sm font-medium text-text transition-colors hover:bg-bg-secondary"
              >
                {link.label}
              </Link>
            ))}
            <Button to="/contact" variant="gold" className="mt-3 w-full">
              Let&apos;s Talk
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
