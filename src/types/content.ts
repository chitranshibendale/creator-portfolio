export type SocialPlatform = 'instagram'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  url: string
}

export interface Stat {
  /** Numeric part, animated on scroll (e.g. 3.3 for "3.3M+"). */
  value: number
  /** Appended after the number, e.g. "K+", "M". */
  suffix?: string
  /** Decimal places to render, e.g. 1 for "3.3M". */
  decimals?: number
  label: string
}

export interface Reel {
  /** Instagram shortcode — the part after /reel/ in the link. */
  id: string
  /** View count at the time of `Profile.viewsAsOf`. Omit if unknown. */
  views?: number
  /** Set for paid brand collaborations. */
  brand?: string
  /** Short description of the collab, shown on the brand card. */
  description?: string
}

export interface Profile {
  name: string
  /** Instagram username without the "@". */
  instagram: string
  role: string
  age: number
  city: string
  tagline: string
  bio: string[]
  niches: string[]
  /** Optional business email. When empty, "collab" buttons open an Instagram DM instead. */
  email?: string
  /** ISO date the view counts were captured. */
  viewsAsOf: string
  reels: Reel[]
}
