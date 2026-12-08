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

All copy lives in **`src/config/profile.ts`** — name, bio, stats, reels, brands and socials.
Search for `TODO` to find every placeholder that must be replaced before sharing.

- **Reels:** paste the Instagram link into `url`. Optionally drop a cover image in `public/reels/` and set `thumbnail: '/reels/name.jpg'`.
- **Brands:** the "Brands I've created with" section appears automatically once `brands` has entries.

## Project structure

```
src/
├── config/profile.ts        # all site content (single source of truth)
├── types/content.ts         # content types
├── components/
│   ├── layout/              # Navbar, Footer, MobileCta
│   ├── sections/            # Hero, Marquee, Reels, Stats, About, Brands
│   ├── ui/                  # Reusable primitives (Button, Reveal, Container, SectionHeading)
│   └── icons/               # Inline SVG icons
├── hooks/                   # useInView, useCountUp, usePrefersReducedMotion
├── lib/                     # helpers (cn, link builders)
└── index.css                # Tailwind entry + design tokens only (no custom CSS)
```

## Deploying

It's a static site: deploy `dist/` to Vercel, Netlify, Cloudflare Pages or GitHub Pages (build command `npm run build`, output `dist`).

Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`.
