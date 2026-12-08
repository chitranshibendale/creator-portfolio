import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Compose conditional Tailwind class names. Conflicting utilities are resolved so the
 * last one wins (e.g. `cn('px-5', 'px-0')` → `px-0`), letting callers override defaults.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
