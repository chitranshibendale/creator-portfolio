import { profile } from '@/config/profile'
import { socialIcons } from '@/components/icons/socialIcons'
import { Container } from '@/components/ui/Container'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-cream/10 pt-8 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-cream/50 sm:flex-row">
        <p>
          © {CURRENT_YEAR} {profile.name}. All rights reserved.
        </p>
        <ul className="flex gap-2" aria-label="Social profiles">
          {profile.socials.map((social) => {
            const Icon = socialIcons[social.platform]
            return (
              <li key={social.platform}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  className="grid size-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-lime hover:text-lime"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            )
          })}
        </ul>
        <p>
          Made with chai in <span className="text-cream">{profile.city}</span> ☕
        </p>
      </Container>
    </footer>
  )
}
