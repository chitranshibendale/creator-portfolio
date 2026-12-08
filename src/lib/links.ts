import { profile } from '@/config/profile'

export const instagramProfileUrl = (username: string): string =>
  `https://www.instagram.com/${username}/`

export const instagramReelUrl = (id: string): string => `https://www.instagram.com/reel/${id}/`

/** Opens a DM thread with the user in the Instagram app (or web). */
export const instagramDmUrl = (username: string): string => `https://ig.me/m/${username}`

export const mailtoLink = (email: string, subject = 'Brand collaboration enquiry'): string =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}`

/** Where every "collab" call-to-action points: business email if set, otherwise Instagram DM. */
export const contactUrl: string = profile.email
  ? mailtoLink(profile.email)
  : instagramDmUrl(profile.instagram)

/** Cover image saved by `npm run covers`. Respects Vite's base path (GitHub Pages sub-folder). */
export const reelCoverUrl = (id: string): string => `${import.meta.env.BASE_URL}reels/${id}.jpg`
