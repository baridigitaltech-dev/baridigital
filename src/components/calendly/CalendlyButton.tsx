import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CALENDLY_URL, openCalendlyPopup } from '@/lib/calendly'

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-light' | 'ghost' | 'gold'
type Size = 'sm' | 'md' | 'lg'

type Props = {
  children?: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  showIcon?: boolean
  url?: string
  /** Extra handler (e.g. close mobile menu) before opening Calendly */
  onClick?: () => void
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'>

export function CalendlyButton({
  children = 'Schedule a Meeting',
  variant = 'gold',
  size = 'md',
  className = '',
  showIcon = true,
  url = CALENDLY_URL,
  disabled,
  onClick,
  ...rest
}: Props) {
  const [busy, setBusy] = useState(false)

  async function handleClick() {
    if (busy) return
    onClick?.()
    setBusy(true)
    try {
      await openCalendlyPopup(url)
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      disabled={disabled || busy}
      aria-label="Schedule a 30-minute meeting via Calendly"
      onClick={handleClick}
      {...rest}
    >
      {showIcon && <CalendarDays size={size === 'sm' ? 16 : 18} aria-hidden />}
      {busy ? 'Opening…' : children}
    </Button>
  )
}

/** Accessible fallback link if JS/popup is unavailable. */
export function CalendlyFallbackLink({
  className = '',
  children = 'Open Calendly in a new tab',
  url = CALENDLY_URL,
}: {
  className?: string
  children?: ReactNode
  url?: string
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  )
}
