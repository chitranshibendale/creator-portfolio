import { useId, useState } from 'react'
import { profile } from '@/config/profile'
import { formatDate, formatViews } from '@/lib/format'
import { instagramProfileUrl } from '@/lib/links'
import { viralReels } from '@/lib/reels'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ReelPreviewCard } from '@/components/ui/ReelPreviewCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowUpRightIcon } from '@/components/icons'

/**
 * Reels rendered before "Show all". Each one is a live Instagram player, so this is kept small
 * for page weight; 6 fills two rows on desktop. Players also lazy-load as they near the screen.
 */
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
      </Container>

      {/* Swipeable rail on phones; grid from tablet up. Cards stay ≥326px, Instagram's minimum embed width. */}
      <Container className="px-0 md:px-8">
        <ul
          id={listId}
          aria-label="Most viewed reels"
          className="flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] items-start gap-4 overflow-x-auto px-5 pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {visible.map((reel, i) => (
            <li
              key={reel.id}
              className="w-[max(326px,calc(100vw-3rem))] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <ReelPreviewCard
                reel={reel}
                heading={`#${i + 1}`}
                subheading={i === 0 ? 'Most viral reel' : undefined}
                embedTitle={`Reel ranked #${i + 1} with ${formatViews(reel.views)} views`}
              />
            </li>
          ))}
        </ul>
      </Container>

      <Container>
        <p className="mt-2 text-center text-sm text-cream/50 md:hidden">Swipe for more →</p>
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
