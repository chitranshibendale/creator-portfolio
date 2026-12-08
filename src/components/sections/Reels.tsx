import { profile } from '@/config/profile'
import { cn } from '@/lib/cn'
import type { Reel } from '@/types/content'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowUpRightIcon, EyeIcon, PlayIcon } from '@/components/icons'

const GRADIENTS = [
  'from-flame via-lilac to-lime',
  'from-lilac via-flame to-ink-soft',
  'from-lime via-lilac to-flame',
  'from-ink-soft via-flame to-lilac',
] as const

function ReelCard({ reel, index }: { reel: Reel; index: number }) {
  const hasLink = reel.url.trim().length > 0
  const Wrapper = hasLink ? 'a' : 'div'
  const linkProps = hasLink
    ? {
        href: reel.url,
        target: '_blank',
        rel: 'noopener noreferrer',
        'aria-label': `Watch "${reel.title}" on Instagram (opens in a new tab)`,
      }
    : {}

  return (
    <Wrapper
      {...linkProps}
      className={cn(
        'group relative block aspect-9/16 overflow-hidden rounded-[1.75rem] bg-linear-to-br ring-1 ring-cream/10',
        'transition-transform duration-500 ease-out hover:-translate-y-2 hover:rotate-[-1deg]',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime',
        GRADIENTS[index % GRADIENTS.length],
      )}
    >
      {reel.thumbnail && (
        <img
          src={reel.thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}

      <span className="absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-cream backdrop-blur">
        {reel.tag}
      </span>

      <span className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-cream/90 text-ink transition-transform duration-300 group-hover:scale-110">
        <PlayIcon className="ml-0.5 size-6" />
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-ink/90 via-ink/40 to-transparent p-4 pt-20">
        <div>
          <p className="font-semibold text-cream">{reel.title}</p>
          {reel.views && (
            <p className="mt-1 flex items-center gap-1.5 text-sm text-cream/75">
              <EyeIcon className="size-4" />
              {reel.views} views
            </p>
          )}
        </div>
        {hasLink && (
          <ArrowUpRightIcon className="size-5 shrink-0 text-cream transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </div>
    </Wrapper>
  )
}

export function Reels() {
  if (profile.reels.length === 0) return null

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Viral work" id="work-title">
          Reels that <span className="font-serif font-normal text-flame italic">broke</span> the
          algorithm.
        </SectionHeading>
      </Container>

      {/* Swipeable rail on mobile, grid from tablet up */}
      <Container className="px-0 sm:px-8">
        <ul className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {profile.reels.map((reel, i) => (
            <Reveal
              as="li"
              key={reel.id}
              delay={i * 100}
              className="w-[68vw] max-w-72 shrink-0 snap-center sm:w-auto sm:max-w-none"
            >
              <ReelCard reel={reel} index={i} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
