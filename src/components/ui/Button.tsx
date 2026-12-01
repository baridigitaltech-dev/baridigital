import { Link } from 'react-router-dom'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-light' | 'ghost' | 'gold'
type Size = 'sm' | 'md' | 'lg'

type Common = {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

type ButtonAsButton = Common &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined
  }

type ButtonAsLink = Common & {
  to: string
  type?: never
  disabled?: boolean
  onClick?: () => void
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-electric via-[#4aa3ff] to-cyan text-white shadow-[0_12px_34px_rgba(59,140,255,0.34)] hover:brightness-110 hover:-translate-y-0.5',
  secondary:
    'bg-card/80 text-text border border-border backdrop-blur-md hover:border-electric/45 hover:bg-bg-secondary hover:-translate-y-0.5',
  outline:
    'border border-border text-text hover:border-electric hover:text-electric bg-transparent hover:-translate-y-0.5',
  'outline-light':
    'border border-white/25 text-white hover:border-cyan hover:bg-card/5 bg-transparent',
  ghost: 'text-text-muted hover:text-text hover:bg-card/60',
  gold: 'bg-gradient-to-r from-purple to-electric text-white shadow-[0_12px_34px_rgba(165,107,255,0.3)] hover:brightness-110 hover:-translate-y-0.5',
}

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-sm rounded-xl',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-6 py-3.5 text-base rounded-2xl',
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...rest
  } = props

  const classes = `inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 disabled:opacity-55 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
