import { profile } from '@/config/profile'
import type { Reel, Stat } from '@/types/content'

type ReelWithViews = Reel & { views: number }

const hasViews = (reel: Reel): reel is ReelWithViews => typeof reel.views === 'number'

export const brandCollabs: Reel[] = profile.reels.filter((reel) => reel.brand)

/** Original (non-sponsored) reels, most viewed first. */
export const viralReels: ReelWithViews[] = profile.reels
  .filter((reel) => !reel.brand)
  .filter(hasViews)
  .sort((a, b) => b.views - a.views)

export const topReel: ReelWithViews | undefined = viralReels[0]

const VIRAL_THRESHOLD = 100_000

/**
 * Turns a raw count into an animated stat. Rounds *down* so a "+" is always truthful
 * (3,352,000 → "3.3M+", 176,421 → "176K+").
 */
function toStat(count: number, label: string, { plus = true } = {}): Stat {
  const suffixPlus = plus ? '+' : ''
  if (count >= 1_000_000) {
    const value = Math.floor(count / 100_000) / 10
    return { value, suffix: `M${suffixPlus}`, decimals: Number.isInteger(value) ? 0 : 1, label }
  }
  if (count >= 1_000) return { value: Math.floor(count / 1_000), suffix: `K${suffixPlus}`, label }
  return { value: count, label }
}

function computeStats(): Stat[] {
  const withViews = profile.reels.filter(hasViews)
  if (withViews.length === 0) return []

  const total = withViews.reduce((sum, reel) => sum + reel.views, 0)
  const top = Math.max(...withViews.map((reel) => reel.views))
  const viralCount = withViews.filter((reel) => reel.views >= VIRAL_THRESHOLD).length

  return [
    toStat(total, 'Total reel views'),
    toStat(top, 'Views on top reel', { plus: false }),
    toStat(Math.floor(total / withViews.length), 'Avg. views per reel'),
    { value: viralCount, label: 'Reels past 100K views' },
  ]
}

export const stats: Stat[] = computeStats()
