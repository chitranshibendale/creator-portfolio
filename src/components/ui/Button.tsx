import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'dark' | 'ghost'

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  icon?: ReactNode
}

const variants: Record<Variant, string> = {
  primary: 'bg-flame text-ink hover:bg-lime',
  secondary: 'bg-cream text-ink hover:bg-lilac',
  dark: 'bg-ink text-cream hover:bg-ink-soft hover:text-lime',
  ghost: 'border border-cream/25 text-cream hover:border-cream hover:bg-cream hover:text-ink',
}

/** Pill-shaped call-to-action link. External links open safely in a new tab. */
export function ButtonLink({
  variant = 'primary',
  icon,
  className,
  children,
  href,
  ...rest
}: ButtonLinkProps) {
  const isExternal = href?.startsWith('http')

  return (
    <a
      href={href}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cn(
        'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors duration-300',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime',
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </a>
  )
}
