import { profile } from '@/config/profile'
import { instagramProfileUrl } from '@/lib/links'
import { Container } from '@/components/ui/Container'
import { InstagramIcon } from '@/components/icons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-cream/10 pt-8 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-cream/50 sm:flex-row">
        <p>
          © {CURRENT_YEAR} {profile.name}. All rights reserved.
        </p>
        <a
          href={instagramProfileUrl(profile.instagram)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/15 px-4 text-cream/80 transition-colors hover:border-lime hover:text-lime"
        >
          <InstagramIcon className="size-5" />@{profile.instagram}
        </a>
        <p>
          Made with chai in <span className="text-cream">{profile.city}</span> ☕
        </p>
      </Container>
    </footer>
  )
}
