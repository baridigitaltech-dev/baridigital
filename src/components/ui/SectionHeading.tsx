import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  children,
}: Props) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} mb-12 md:mb-16`}>
      {eyebrow && (
        <p
          className={`mb-3 inline-flex items-center gap-2 font-mono-label text-[0.68rem] ${
            light ? 'text-purple' : 'text-cyan'
          }`}
        >
          <span className="h-px w-4 bg-current opacity-70" />
          {eyebrow}
          <span className="h-px w-4 bg-current opacity-70" />
        </p>
      )}
      <h2
        className={`text-balance text-3xl font-bold leading-[1.12] tracking-[-0.03em] md:text-4xl lg:text-[2.85rem] ${
          light ? 'text-white' : 'text-text'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            light ? 'text-white/70' : 'text-text-muted'
          }`}
        >
          {description}
        </p>
      )}
      {children}
      <div
        className={`glow-line mt-7 w-28 ${align === 'center' ? 'mx-auto' : ''}`}
        aria-hidden
      />
    </div>
  )
}
