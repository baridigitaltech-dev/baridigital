import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CalendlyButton } from '@/components/calendly/CalendlyButton'
import { JumpingText } from '@/components/ui/JumpingText'
import { StretchyMegaBrand } from '@/components/ui/StretchyMegaBrand'
import { footerLinks, siteConfig } from '@/data/site'
import { duration, easeOutExpo } from '@/lib/motion'

const mainMenu = [
  { label: 'Work', href: '/work' },
  { label: 'About us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

const talkBtn =
  '!rounded-full !border-0 !bg-black !px-5 !py-2.5 !text-sm !font-semibold !text-white shadow-none transition-transform duration-300 hover:!-translate-y-0.5 hover:!bg-black/90 hover:!text-white'

function FooterJumpLink({
  to,
  href,
  label,
  external,
  withArrow,
}: {
  to?: string
  href?: string
  label: string
  external?: boolean
  withArrow?: boolean
}) {
  const className =
    'footer-jump-link inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-white/92 transition-colors duration-300 hover:text-white'

  const inner = (
    <>
      <JumpingText text={label} />
      {withArrow ? <ArrowUpRight size={14} aria-hidden /> : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={className} aria-label={label}>
        {inner}
      </Link>
    )
  }

  return (
    <a
      href={href}
      aria-label={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={className}
    >
      {inner}
    </a>
  )
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const socials = [
    { href: siteConfig.social.linkedin, label: 'LinkedIn' },
    { href: siteConfig.social.instagram, label: 'Instagram' },
    { href: siteConfig.social.facebook, label: 'Facebook' },
    { href: siteConfig.social.github, label: 'GitHub' },
  ].filter((s) => Boolean(s.href))

  const extras = footerLinks.filter((l) =>
    ['/pricing', '/careers'].includes(l.href),
  )

  const contactItems =
    socials.length > 0
      ? socials
      : [
          { href: `mailto:${siteConfig.email}`, label: 'Email' },
          { href: '/contact', label: 'Contact' },
        ]

  return (
    <footer ref={footerRef} className="footer-studio relative overflow-x-clip text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M25 45c35-22 55 12 78-6s42 28 58 6' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round'/%3E%3Cpath d='M35 135c28 16 48-22 74-6s38-32 54-12' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round'/%3E%3Ccircle cx='155' cy='55' r='9' fill='none' stroke='%23000' stroke-width='2'/%3E%3Cpath d='M60 90c18 8 30-14 48-4' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E")`,
          backgroundSize: '240px 240px',
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-28 top-8 h-72 w-72 rounded-full bg-black/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-48 h-80 w-80 rounded-full bg-white/15 blur-3xl" />

      <div className="relative mx-auto max-w-[96rem] px-5 pt-16 sm:px-8 md:pt-24 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_0.65fr_0.8fr_0.85fr] lg:gap-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: duration.slow, ease: easeOutExpo }}
          >
            <h2 className="max-w-lg font-display text-[clamp(2rem,4.6vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.045em] text-white">
              Okay, that&apos;s enough website
            </h2>
            <div className="mt-7">
              <CalendlyButton showIcon={false} variant="secondary" size="md" className={talkBtn}>
                Let&apos;s Talk
                <ArrowUpRight size={16} aria-hidden />
              </CalendlyButton>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: duration.slow, delay: 0.06, ease: easeOutExpo }}
          >
            <p className="font-display text-[1.05rem] font-semibold text-white">Main Menu</p>
            <ul className="mt-5 space-y-2.5">
              {mainMenu.map((link) => (
                <li key={link.href}>
                  <FooterJumpLink to={link.href} label={link.label} />
                </li>
              ))}
              {extras.map((link) => (
                <li key={link.href}>
                  <FooterJumpLink to={link.href} label={link.label} />
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: duration.slow, delay: 0.1, ease: easeOutExpo }}
          >
            <p className="font-display text-[1.05rem] font-semibold text-white">Schedule</p>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-white/92">
              Monday–Friday
              <br />
              10:00–19:00 IST
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/78">
              India · Ireland
              <br />
              UK · Canada
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: duration.slow, delay: 0.14, ease: easeOutExpo }}
          >
            <CalendlyButton showIcon={false} variant="secondary" size="md" className={talkBtn}>
              Let&apos;s Talk
              <ArrowUpRight size={16} aria-hidden />
            </CalendlyButton>
            <ul className="mt-6 space-y-2.5">
              {contactItems.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith('/') ? (
                    <FooterJumpLink to={item.href} label={item.label} withArrow />
                  ) : (
                    <FooterJumpLink
                      href={item.href}
                      label={item.label}
                      external={item.href.startsWith('http')}
                      withArrow
                    />
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-white/25 pt-9 md:grid-cols-[1.25fr_1fr_0.85fr] md:items-end lg:mt-20">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/68">
              Email us
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={siteConfig.email}
              className="footer-jump-link mt-2 inline-block font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl"
            >
              <JumpingText text={siteConfig.email} />
            </a>
            <p className="mt-5 text-xs text-white/62">
              © Copyright {siteConfig.copyrightYear} — {siteConfig.shortName}
            </p>
          </div>

          <p className="max-w-xs text-[0.95rem] leading-relaxed text-white/88 md:justify-self-center md:text-center">
            Handmade by humans.
            <br />
            Well, digitally.
          </p>

          <p className="text-[0.95rem] leading-relaxed text-white/88 md:text-right">
            Kolkata / India
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-5 text-xs text-white/55">
          <FooterJumpLink to="/privacy" label="Privacy Policy" />
          <FooterJumpLink to="/terms" label="Terms & Conditions" />
        </div>

        <StretchyMegaBrand
          text="Bari Digital"
          className="mt-8 md:mt-10"
          scrollTarget={footerRef}
        />
      </div>
    </footer>
  )
}
