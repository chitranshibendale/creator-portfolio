import type { Profile } from '@/types/content'

/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update the portfolio — no component changes needed.
 *
 * Reels: add the shortcode from the link (instagram.com/reel/<id>/) and its views.
 * Stats are calculated from these numbers automatically.
 */
export const profile: Profile = {
  name: 'Chitranshi Bendale',
  instagram: 'chitranshibendale',
  role: 'Content Creator & Influencer',
  age: 25,
  city: 'Hyderabad',
  tagline: 'Scroll-stopping stories that make brands unforgettable.',
  bio: [
    "Hey! I'm a 25-year-old creator from Hyderabad turning everyday moments into reels people can't stop watching.",
    'I blend relatable storytelling, trending formats and a sharp eye for aesthetics — so your brand shows up in feeds the way it deserves to: native, memorable and shareable.',
  ],
  niches: ['Lifestyle', 'Fashion', 'Beauty', 'Food', 'Travel', 'Hyderabad Vibes'],
  email: '',

  viewsAsOf: '2026-12-09',
  reels: [
    // Brand collaborations
    {
      id: 'DgUWGZ7sQPS',
      brand: 'Dapigo',
      views: 16_000,
      description: 'Sponsored reel for Dapigo',
    },
    {
      id: 'DbVvMEgyvXE',
      brand: 'Leysha',
      description: 'Basmati rice collab',
    },

    // Original content
    { id: 'Deb3WsrSEEz', views: 34_000 },
    { id: 'Dd9L995y5PX', views: 38_000 },
    { id: 'DcoMjAkIfJw', views: 18_000 },
    { id: 'DbdfJ1oSWln', views: 28_000 },
    { id: 'DbYfdmvyIpd', views: 273_000 },
    { id: 'Da7P-d-S5_c', views: 143_000 },
    { id: 'DapNlioSclU', views: 113_000 },
    { id: 'DafkcSTS4GG', views: 37_000 },
    { id: 'DaXLvasS467', views: 816_000 },
    { id: 'DaNdm_1yUac', views: 27_000 },
    { id: 'DZ489XZSdYB', views: 14_000 },
    { id: 'DZ1oV53ygOw', views: 477_000 },
    { id: 'DZzYvBUhoU5', views: 12_000 },
    { id: 'DZueCEDyjZq', views: 18_000 },
    { id: 'DY_kPihSrno', views: 127_000 },
    { id: 'DYr0Ur5yaWn', views: 17_000 },
    { id: 'DYkFjIfyWU_', views: 144_000 },
    { id: 'DYe9JY6yD3E', views: 1_000_000 },
  ],
}
