# Creator Portfolio

A fast, mobile-first portfolio / media kit for brand collaborations. Purely front end — no backend, no database.

**Stack:** React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · oxlint · Prettier

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build → dist/
npm run preview    # serve the production build
npm run lint       # oxlint
npm run format     # prettier (also sorts Tailwind classes)
```

## Editing content

All content lives in **`src/config/profile.ts`**.

- **Add a reel:** copy the shortcode from the link (`instagram.com/reel/<shortcode>/`) and add `{ id, views }`. Tracking parameters (`?igsh=…`) are not needed. Then run `npm run covers` to save its cover image to `public/reels/` and commit it.
- **Brand collab:** add `brand` (and optional `description`) — it moves to the "Brand collabs" section.
- **Stats** (total views, top reel, average, reels past 100K) are calculated from the reel views automatically. Update `viewsAsOf` when you refresh numbers.
- **Contact:** "Let's collab" buttons open an Instagram DM. Set `email` to switch them to email instead.

## Project structure

```
src/
├── config/profile.ts        # all site content (single source of truth)
├── types/content.ts         # content types
├── components/
│   ├── layout/              # Navbar, Footer, MobileCta
│   ├── sections/            # Hero, Marquee, Stats, Reels, Collabs, About
│   ├── ui/                  # Reusable primitives (Button, Reveal, Container, SectionHeading)
│   └── icons/               # Inline SVG icons
├── hooks/                   # useInView, useCountUp, usePrefersReducedMotion
├── lib/                     # helpers: links, formatting, reel stats
└── index.css                # Tailwind entry + design tokens only (no custom CSS)
```

## Deploying

It's a static site: deploy `dist/` to Vercel, Netlify, Cloudflare Pages or GitHub Pages (build command `npm run build`, output `dist`).

Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`.
