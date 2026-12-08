export type SocialPlatform = 'instagram' | 'youtube'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  url: string
}

export interface Stat {
  /** Numeric part, animated on scroll (e.g. 250 for "250K+"). */
  value: number
  /** Appended after the number, e.g. "K+", "M", "%". */
  suffix?: string
  /** Decimal places to render, e.g. 1 for "4.8%". */
  decimals?: number
  label: string
}

export interface Reel {
  id: string
  title: string
  /** Public Instagram/YouTube link. Leave empty until the real link is available. */
  url: string
  /** Display string such as "2.1M". */
  views?: string
  /** Path to an image in /public, e.g. "/reels/goa-trip.jpg". Falls back to a gradient. */
  thumbnail?: string
  tag: string
}

export interface Profile {
  name: string
  role: string
  age: number
  city: string
  tagline: string
  bio: string[]
  niches: string[]
  email: string
  stats: Stat[]
  reels: Reel[]
  /** Past brand collaborations. The section hides itself when empty. */
  brands: string[]
  socials: SocialLink[]
}
