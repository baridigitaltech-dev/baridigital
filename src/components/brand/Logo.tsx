import { Link } from 'react-router-dom'

type LogoProps = {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  full?: boolean
}

const markHeights = {
  sm: 'h-8 md:h-9',
  md: 'h-9 md:h-11',
  lg: 'h-11 md:h-12',
} as const

const fullHeights = {
  sm: 'h-14 md:h-16',
  md: 'h-16 md:h-[4.5rem]',
  lg: 'h-20 md:h-28',
} as const

export function Logo({ className = '', size = 'md', full = false }: LogoProps) {
  if (full) {
    return (
      <Link
        to="/"
        className={`inline-flex shrink-0 items-center transition-opacity duration-300 hover:opacity-95 ${className}`}
        aria-label="Bari Digital Private Limited home"
      >
        <img
          src="/brand/logo.png?v=6"
          alt="Bari Digital Private Limited"
          className={`${fullHeights[size]} w-auto max-w-[180px] object-contain object-left select-none`}
          width={180}
          height={127}
          decoding="async"
        />
      </Link>
    )
  }

  return (
    <Link
      to="/"
      className={`group inline-flex shrink-0 items-center gap-2.5 md:gap-3 transition-opacity duration-300 hover:opacity-95 ${className}`}
      aria-label="Bari Digital Private Limited home"
    >
      <span className="relative inline-flex shrink-0 items-center justify-center">
        <span className="pointer-events-none absolute inset-0 -m-1 rounded-xl bg-electric/10 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <img
          src="/brand/logo-mark.png?v=6"
          alt=""
          aria-hidden
          className={`relative ${markHeights[size]} w-auto object-contain select-none`}
          width={96}
          height={54}
          decoding="async"
        />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[0.82rem] font-bold tracking-[0.05em] text-text min-[380px]:text-[0.92rem] sm:text-[1.02rem] md:text-[1.08rem]">
          BARI <span className="text-cyan">DIGITAL</span>
        </span>
        <span className="mt-1 hidden font-mono-label text-[0.52rem] text-text-muted min-[380px]:inline sm:mt-1.5 sm:text-[0.58rem]">
          Private Limited
        </span>
      </span>
    </Link>
  )
}
