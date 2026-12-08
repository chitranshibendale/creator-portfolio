import { useId, useState } from 'react'
import { profile } from '@/config/profile'
import { cn } from '@/lib/cn'
import { formatDate, formatViews } from '@/lib/format'
import { instagramProfileUrl, instagramReelUrl } from '@/lib/links'
import { viralReels } from '@/lib/reels'
import type { Reel } from '@/types/content'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowUpRightIcon, InstagramIcon, PlayIcon } from '@/components/icons'

/** Reels visible before "Show all" — keeps the page short. */
const INITIAL_COUNT = 8

const GRADIENTS = [
  'from-flame via-lilac to-lime',
  'from-lilac via-flame to-ink-soft',
  'from-lime via-lilac to-flame',
  'from-ink-soft via-flame to-lilac',
] as const

function ReelCard({ reel, rank }: { reel: Reel & { views: number }; rank: number }) {
  const views = formatViews(reel.views)

  return (
    <a
      href={instagramReelUrl(reel.id)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Reel ranked #${rank} with ${views} views — watch on Instagram (opens in a new tab)`}
      className={cn(
        'group relative flex aspect-9/16 flex-col justify-between overflow-hidden rounded-[1.75rem] bg-linear-to-br p-4 ring-1 ring-cream/10',
        'transition-transform duration-500 ease-out hover:-translate-y-2 hover:rotate-[-1deg]',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime',
        GRADIENTS[(rank - 1) % GRADIENTS.length],
      )}
    >
      <div className="flex items-start justify-between">
        <span className="rounded-full bg-ink/70 px-3 py-1 text-xs font-bold text-cream backdrop-blur">
          #{rank}
        </span>
        <InstagramIcon className="size-5 text-ink/70" />
      </div>

      <span className="mx-auto grid size-12 place-items-center rounded-full bg-cream/90 text-ink transition-transform duration-300 group-hover:scale-110 sm:size-14">
        <PlayIcon className="ml-0.5 size-5 sm:size-6" />
      </span>

      <div className="-mx-4 -mb-4 flex items-end justify-between gap-2 bg-linear-to-t from-ink/90 via-ink/50 to-transparent p-4 pt-12">
        <p className="leading-none text-cream">
          <span className="block text-3xl font-extrabold tracking-tighter sm:text-4xl">
            {views}
          </span>
          <span className="text-xs font-semibold tracking-widest text-cream/70 uppercase">
            views
          </span>
        </p>
        <ArrowUpRightIcon className="size-5 shrink-0 text-cream transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </a>
  )
}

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

        <ul id={listId} className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((reel, i) => (
            <Reveal as="li" key={reel.id} delay={(i % INITIAL_COUNT) * 70}>
              <ReelCard reel={reel} rank={i + 1} />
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
