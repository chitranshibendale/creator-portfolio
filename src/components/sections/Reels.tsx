import { useId, useState } from 'react'
import { profile } from '@/config/profile'
import { formatDate } from '@/lib/format'
import { instagramProfileUrl } from '@/lib/links'
import { viralReels } from '@/lib/reels'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ReelCard } from '@/components/ui/ReelCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowUpRightIcon } from '@/components/icons'

/** One full row on desktop (6 columns), three rows of two on phones. */
const INITIAL_COUNT = 6

export function Reels() {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()

  if (viralReels.length === 0) return null

  const visible = expanded ? viralReels : viralReels.slice(0, INITIAL_COUNT)
  const hiddenCount = viralReels.length - INITIAL_COUNT

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Viral work" id="work-title">
          Reels that <span className="font-serif font-normal text-flame italic">broke</span> the
          algorithm.
        </SectionHeading>

        <ul
          id={listId}
          aria-label="Most viewed reels"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {visible.map((reel, i) => (
            <Reveal as="li" key={reel.id} delay={(i % INITIAL_COUNT) * 60}>
              <ReelCard reel={reel} label={`#${i + 1}`} />
            </Reveal>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-cream/50">Views as of {formatDate(profile.viewsAsOf)}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {hiddenCount > 0 && (
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={listId}
                onClick={() => setExpanded((open) => !open)}
                className="inline-flex min-h-12 items-center rounded-full border border-cream/25 px-6 font-semibold text-cream transition-colors hover:border-cream hover:bg-cream hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >
                {expanded ? 'Show less' : `Show all ${viralReels.length} reels`}
              </button>
            )}
            <ButtonLink
              href={instagramProfileUrl(profile.instagram)}
              variant="secondary"
              icon={<ArrowUpRightIcon />}
            >
              @{profile.instagram}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
