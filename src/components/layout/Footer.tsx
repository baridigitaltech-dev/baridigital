import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/brand/Logo'
import { footerLinks, siteConfig } from '@/data/site'
import { services } from '@/data/services'

function SocialIcon({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      {label === 'LinkedIn' && (
        <path d="M6.94 8.5H3.75V20h3.19V8.5zM5.34 3.5a1.85 1.85 0 100 3.7 1.85 1.85 0 000-3.7zM20.25 20h-3.18v-5.6c0-1.34-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20H9.88V8.5h3.05v1.57h.04c.43-.8 1.47-1.65 3.02-1.65 3.23 0 3.82 2.13 3.82 4.9V20z" />
      )}
      {label === 'Instagram' && (
        <path d="M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm0 2a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2H7zm5 2.8A4.2 4.2 0 1112 16.2 4.2 4.2 0 0112 7.8zm0 2a2.2 2.2 0 100 4.4 2.2 2.2 0 000-4.4zm5.15-2.55a1 1 0 110 2 1 1 0 010-2z" />
      )}
      {label === 'Facebook' && (
        <path d="M14.5 8.5V6.8c0-.7.5-1.1 1.2-1.1H17V3h-2.4C11.9 3 11 5 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.4l.6-2.7h-3z" />
      )}
      {label === 'GitHub' && (
        <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85 0 1.7.11 2.5.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z" />
      )}
    </svg>
  )
}

export function Footer() {
  const socials = [
    { href: siteConfig.social.linkedin, label: 'LinkedIn' },
    { href: siteConfig.social.instagram, label: 'Instagram' },
    { href: siteConfig.social.facebook, label: 'Facebook' },
    { href: siteConfig.social.github, label: 'GitHub' },
  ].filter((s) => Boolean(s.href))

  return (
    <footer className="relative overflow-hidden border-t border-border bg-bg-secondary text-text">
      <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-30" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-electric/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 top-10 h-48 w-48 rounded-full bg-purple/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo size="lg" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-muted">
              {siteConfig.tagline} We help businesses innovate, develop, and grow with premium digital solutions.
            </p>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-3">
                {socials.map(({ href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/40 text-text-muted transition-all hover:-translate-y-0.5 hover:border-electric hover:text-electric"
                  >
                    <SocialIcon label={label} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="font-mono-label text-xs text-cyan">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-text-muted transition-colors hover:text-text">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-label text-xs text-cyan">Services</h3>
            <ul className="mt-4 space-y-2">
              {services.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-text-muted transition-colors hover:text-text"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-label text-xs text-cyan">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-text-muted">
              <li className="flex gap-2">
                <Mail size={16} className="mt-0.5 shrink-0 text-electric" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-text">
                  {siteConfig.email}
                </a>
              </li>
              {siteConfig.phone && (
                <li className="flex gap-2">
                  <Phone size={16} className="mt-0.5 shrink-0 text-electric" />
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="hover:text-text">
                    {siteConfig.phone}
                  </a>
                </li>
              )}
              <li className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-electric" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-text">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-text">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
