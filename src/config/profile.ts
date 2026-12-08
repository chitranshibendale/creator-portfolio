import type { Profile } from '@/types/content'

/**
 * Single source of truth for every piece of copy on the site.
 * Edit this file to update the portfolio — no component changes needed.
 *
 * Values marked `TODO` are placeholders and must be replaced before sharing the link.
 */
export const profile: Profile = {
  name: 'Chitranshi Bandale',
  role: 'Content Creator & Influencer',
  age: 25,
  city: 'Hyderabad',
  tagline: 'Scroll-stopping stories that make brands unforgettable.',
  bio: [
    "Hey! I'm a 25-year-old creator from Hyderabad turning everyday moments into reels people can't stop watching.",
    'I blend relatable storytelling, trending formats and a sharp eye for aesthetics — so your brand shows up in feeds the way it deserves to: native, memorable and shareable.',
  ],
  niches: ['Lifestyle', 'Fashion', 'Beauty', 'Food', 'Travel', 'Hyderabad Vibes'], // TODO: confirm niches
  email: 'hello@example.com', // TODO

  // TODO: replace with real numbers from Instagram Insights
  stats: [
    { value: 100, suffix: 'K+', label: 'Followers' },
    { value: 5, suffix: 'M+', label: 'Monthly views' },
    { value: 6.5, suffix: '%', decimals: 1, label: 'Engagement rate' },
    { value: 20, suffix: '+', label: 'Brand collabs' },
  ],

  // TODO: paste viral reel links (and optionally add thumbnails to /public/reels)
  reels: [
    { id: 'reel-1', title: 'Viral reel #1', url: '', views: '1.2M', tag: 'Lifestyle' },
    { id: 'reel-2', title: 'Viral reel #2', url: '', views: '860K', tag: 'Fashion' },
    { id: 'reel-3', title: 'Viral reel #3', url: '', views: '640K', tag: 'Food' },
    { id: 'reel-4', title: 'Viral reel #4', url: '', views: '520K', tag: 'Travel' },
  ],

  brands: [], // TODO: e.g. ['Nykaa', 'Swiggy'] — section appears automatically once filled

  socials: [
    { platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/' }, // TODO
    { platform: 'youtube', label: 'YouTube', url: 'https://youtube.com/' }, // TODO
  ],
}
