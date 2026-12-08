import { useEffect, useState } from 'react'
import { profile } from '@/config/profile'
import { cn } from '@/lib/cn'
import { contactUrl } from '@/lib/links'
import { Container } from '@/components/ui/Container'

const NAV_ITEMS = [
  { href: '#work', label: 'Work' },
  { href: '#collabs', label: 'Collabs' },
  { href: '#about', label: 'About' },
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300',
        scrolled ? 'border-b border-cream/10 bg-ink/75 backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#top"
          className="text-lg font-extrabold tracking-tight text-cream"
          aria-label={`${profile.name} — back to top`}
        >
          {profile.name}
          <span className="text-flame">.</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-cream/75 transition-colors hover:text-cream"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center rounded-full bg-cream px-4 text-sm font-semibold text-ink transition-colors hover:bg-lime"
          >
            Let&apos;s collab
          </a>
        </nav>
      </Container>
    </header>
  )
}
