import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SEO } from '@/components/seo/SEO'
import { EnquiryForm } from '@/components/forms/EnquiryForm'
import { siteConfig } from '@/data/site'

export function ContactPage() {
  const wa = siteConfig.whatsapp
    ? `https://wa.me/${siteConfig.whatsapp}`
    : null

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Bari Digital Private Limited for project enquiries and consultations."
        path="/contact"
      />
      <section className="gradient-navy pt-32 pb-16 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <p className="font-mono-label text-xs text-purple">Contact</p>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">Let&apos;s Talk</h1>
          <p className="mt-4 max-w-2xl text-white/70">
            Tell us about your project. We work with clients across India, Ireland, the UK, Canada and
            other global markets.
          </p>
        </div>
      </section>

      <section className="bg-bg py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-text">Contact Information</h2>
            <ul className="mt-6 space-y-5 text-sm text-text-muted">
              <li className="flex gap-3">
                <Mail className="shrink-0 text-cyan" size={18} />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-cyan">
                  {siteConfig.email}
                </a>
              </li>
              {siteConfig.phone && (
                <li className="flex gap-3">
                  <Phone className="shrink-0 text-cyan" size={18} />
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="hover:text-cyan">
                    {siteConfig.phone}
                  </a>
                </li>
              )}
              <li className="flex gap-3">
                <MapPin className="shrink-0 text-cyan" size={18} />
                <span>{siteConfig.address}</span>
              </li>
            </ul>

            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-medium text-white"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
            )}

            <div className="mt-8 rounded-2xl border border-border bg-card p-5 text-sm text-text-muted">
              <p className="font-medium text-text">How enquiries work</p>
              <p className="mt-2 leading-relaxed">
                Submissions are prepared securely in your browser and sent via WhatsApp / email to{' '}
                <span className="text-text">{siteConfig.email}</span>. A backend email API can be
                connected later using environment variables — we never show a fake success state.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Office map"
                src={siteConfig.mapsEmbed}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
            <h2 className="font-display text-2xl font-semibold text-text">Project Enquiry</h2>
            <p className="mt-2 text-sm text-text-muted">
              Share your requirements and we&apos;ll get back with next steps.
            </p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
