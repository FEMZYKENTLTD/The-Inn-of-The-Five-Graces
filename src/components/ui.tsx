import { ArrowRight, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { business } from '../data/inn'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'light' | 'outline-light' | 'outline-dark'
  external?: boolean
  icon?: 'arrow' | 'phone' | 'none'
  className?: string
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  external = false,
  icon = 'arrow',
  className = '',
}: ButtonLinkProps) {
  const variants: Record<string, string> = {
    primary:
      'bg-clay-700 text-cream hover:bg-clay-800 shadow-[0_10px_30px_-12px_rgba(74,44,29,0.5)]',
    light: 'bg-turq-500 text-ink hover:bg-turq-400',
    'outline-light':
      'border border-cream/50 text-cream backdrop-blur-sm hover:border-cream hover:bg-cream hover:text-clay-800',
    'outline-dark':
      'border border-clay-700/35 text-clay-800 hover:border-clay-700 hover:bg-clay-700 hover:text-cream',
  }

  const Icon =
    icon === 'phone' ? Phone : icon === 'arrow' ? ArrowRight : null

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[12px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 ${variants[variant]} ${className}`}
    >
      {children}
      {Icon && (
        <Icon
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </a>
  )
}

type SectionIntroProps = {
  eyebrow: string
  title: string
  lede?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
}

export function SectionIntro({
  eyebrow,
  title,
  lede,
  align = 'left',
  tone = 'light',
}: SectionIntroProps) {
  const centered = align === 'center'
  const isDark = tone === 'dark'
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p
        className={`flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] uppercase ${
          centered ? 'justify-center' : ''
        } ${isDark ? 'text-turq-300' : 'text-turq-700'}`}
      >
        {!centered && (
          <span
            className={`h-px w-8 ${isDark ? 'bg-turq-400/70' : 'bg-turq-600/60'}`}
            aria-hidden="true"
          />
        )}
        {eyebrow}
      </p>
      <h2
        className={`mt-5 font-display text-[clamp(2rem,4.5vw,3.15rem)] leading-[1.12] ${
          isDark ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-6 text-base leading-8 sm:text-lg ${
            isDark ? 'text-cream/80' : 'text-ink/70'
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  )
}

/** Reusable closing call-to-action band. */
export function CtaBand() {
  return (
    <section className="grain relative overflow-hidden bg-clay-700 text-cream">
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-turq-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-clay-900/40 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.32em] text-turq-200 uppercase">
              Plan your stay
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.1rem,4.5vw,3.25rem)] leading-[1.1]">
              We look forward to welcoming you to Santa Fe.
            </h2>
            <p className="mt-5 text-base leading-8 text-cream/80">
              Call the inn directly or visit the official website for reservations and
              availability.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href={business.phoneHref} variant="light" icon="phone">
              {business.phoneDisplay}
            </ButtonLink>
            <ButtonLink href={business.websiteHref} variant="outline-light" external>
              {business.website}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
