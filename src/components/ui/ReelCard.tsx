import { formatViews } from '@/lib/format'
import { instagramReelUrl, reelCoverUrl } from '@/lib/links'
import type { Reel } from '@/types/content'
import { ArrowUpRightIcon, PlayIcon } from '@/components/icons'

/** Native dimensions of covers in /public/reels (9:16). Lets the browser reserve space before load. */
const COVER_WIDTH = 480
const COVER_HEIGHT = 852

interface ReelCardProps {
  reel: Reel
  /** Short label on the top-left chip, e.g. "#1" or a brand name. */
  label: string
  /** Load immediately instead of lazily — use for cards visible on first paint. */
  priority?: boolean
}

/** A 9:16 reel cover that opens the reel on Instagram. */
export function ReelCard({ reel, label, priority = false }: ReelCardProps) {
  const views = reel.views !== undefined ? formatViews(reel.views) : undefined
  const description = [label, views && `${views} views`].filter(Boolean).join(', ')

  return (
    <a
      href={instagramReelUrl(reel.id)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${description} — watch on Instagram (opens in a new tab)`}
      className="group relative block aspect-9/16 overflow-hidden rounded-2xl bg-ink-soft ring-1 ring-cream/10 transition-transform duration-500 ease-out hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime sm:rounded-3xl"
    >
      <img
        src={reelCoverUrl(reel.id)}
        alt=""
        width={COVER_WIDTH}
        height={COVER_HEIGHT}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <span className="absolute top-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-ink/75 px-2.5 py-1 text-xs font-bold text-cream backdrop-blur sm:top-3 sm:left-3">
        {label}
      </span>

      <span className="absolute inset-0 m-auto grid size-11 place-items-center rounded-full bg-cream/85 text-ink opacity-90 transition duration-300 group-hover:scale-110 group-hover:opacity-100">
        <PlayIcon className="ml-0.5 size-5" />
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-linear-to-t from-ink/90 via-ink/40 to-transparent p-3 pt-12">
        {views ? (
          <p className="leading-none text-cream">
            <span className="block text-2xl font-extrabold tracking-tighter">{views}</span>
            <span className="text-[0.65rem] font-semibold tracking-widest text-cream/70 uppercase">
              views
            </span>
          </p>
        ) : (
          <span />
        )}
        <ArrowUpRightIcon className="size-4 shrink-0 text-cream transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </a>
  )
}
