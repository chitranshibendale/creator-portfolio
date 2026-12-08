import type { ReactNode } from 'react'
import { formatViews } from '@/lib/format'
import { instagramReelUrl } from '@/lib/links'
import type { Reel } from '@/types/content'
import { InstagramEmbed } from './InstagramEmbed'
import { ArrowUpRightIcon } from '@/components/icons'

interface ReelPreviewCardProps {
  reel: Reel
  heading: ReactNode
  subheading?: string
  /** Accessible title for the embedded player. */
  embedTitle: string
}

/** A reel shown with Instagram's own player, framed by a heading, view badge and outbound link. */
export function ReelPreviewCard({ reel, heading, subheading, embedTitle }: ReelPreviewCardProps) {
  return (
    <article className="overflow-hidden rounded-[2rem] bg-ink-soft ring-1 ring-cream/10">
      <header className="flex min-h-20 items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <h3 className="truncate text-2xl font-extrabold tracking-tight text-cream">{heading}</h3>
          {subheading && <p className="truncate text-sm text-cream/60">{subheading}</p>}
        </div>
        {reel.views !== undefined && (
          <span className="shrink-0 rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink">
            {formatViews(reel.views)} views
          </span>
        )}
      </header>

      <InstagramEmbed reelId={reel.id} title={embedTitle} />

      <a
        href={instagramReelUrl(reel.id)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-between px-5 font-semibold text-cream transition-colors hover:text-lime focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime"
      >
        Watch on Instagram
        <ArrowUpRightIcon className="size-5" />
      </a>
    </article>
  )
}
