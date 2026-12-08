import { profile } from '@/config/profile'
import { formatViews } from '@/lib/format'
import { contactUrl, instagramReelUrl, reelCoverUrl } from '@/lib/links'
import { topReel } from '@/lib/reels'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ArrowUpRightIcon, MapPinIcon, PlayIcon, SparkleIcon } from '@/components/icons'

const BADGE_TEXT = `${profile.role} • ${profile.city} • `.toUpperCase()
/** Circumference of the r=38 text path, so the label wraps the badge exactly once. */
const BADGE_PATH_LENGTH = 2 * Math.PI * 38

function SpinningBadge() {
  return (
    <div className="absolute -right-8 -bottom-10 size-28 sm:-right-14 sm:size-32" aria-hidden>
      <svg viewBox="0 0 100 100" className="size-full motion-safe:animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="50" className="fill-lime" />
        <text className="fill-ink text-[7.5px] font-bold">
          <textPath
            href="#badge-circle"
            textLength={BADGE_PATH_LENGTH}
            lengthAdjust="spacingAndGlyphs"
          >
            {BADGE_TEXT}
          </textPath>
        </text>
      </svg>
      <SparkleIcon className="absolute inset-0 m-auto size-7 text-ink" />
    </div>
  )
}

function PhoneMock() {
  const views = topReel ? formatViews(topReel.views) : undefined

  return (
    <div className="relative mx-auto w-56 rotate-3 sm:w-64 lg:w-72">
      <a
        href={topReel ? instagramReelUrl(topReel.id) : '#work'}
        target={topReel ? '_blank' : undefined}
        rel={topReel ? 'noopener noreferrer' : undefined}
        aria-label={
          views ? `Watch my most viral reel, ${views} views, on Instagram` : 'See my reels'
        }
        className="relative block aspect-9/16 transition-transform duration-500 hover:-rotate-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
      >
        <div className="relative size-full overflow-hidden rounded-[2.5rem] border-[6px] border-cream/90 bg-linear-to-br from-flame via-lilac to-lime shadow-2xl shadow-flame/25">
          {topReel && (
            <img
              src={reelCoverUrl(topReel.id)}
              alt=""
              width={480}
              height={852}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          )}
          <div className="absolute inset-x-0 top-0 z-10 mx-auto mt-3 h-5 w-20 rounded-full bg-ink" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full bg-ink/85 text-cream backdrop-blur">
              <PlayIcon className="ml-1 size-7" />
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent p-5 pt-16">
            <p className="text-sm font-semibold text-cream">@{profile.instagram}</p>
            <p className="font-serif text-xl text-cream italic">“My most viral reel”</p>
          </div>
        </div>
      </a>

      {/* Floating stickers */}
      <span className="absolute top-10 -right-6 -rotate-6 rounded-2xl bg-cream px-3 py-2 text-sm font-bold text-ink shadow-lg motion-safe:animate-float sm:-right-12">
        <MapPinIcon className="mr-1 inline size-4 -translate-y-px text-flame" />
        {profile.city}
      </span>
      {views && (
        <span className="absolute top-1/2 -left-8 rotate-[-8deg] rounded-full bg-ink px-4 py-2 text-sm font-bold text-lime shadow-lg ring-1 ring-cream/15 [animation-delay:1.5s] motion-safe:animate-float sm:-left-16">
          ▶ {views} views
        </span>
      )}
      <SpinningBadge />
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      {/* Ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 size-96 rounded-full bg-flame/25 blur-3xl" />
        <div className="absolute top-1/3 -right-40 size-[28rem] rounded-full bg-lilac/20 blur-3xl" />
      </div>

      <Container className="grid items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-sm text-cream/80">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime/70" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            Now booking brand collabs
          </p>

          <h1
            id="hero-title"
            className="text-[clamp(3.25rem,11vw,7.5rem)] leading-[0.88] font-extrabold tracking-tighter text-cream"
          >
            Stories
            <br />
            that{' '}
            <span className="font-serif font-normal tracking-normal text-flame italic">stop</span>
            <br />
            the scroll.
          </h1>

          <p className="mt-8 max-w-md text-lg text-pretty text-cream/70">
            I&apos;m <strong className="font-semibold text-cream">{profile.name}</strong>, a{' '}
            {profile.age}-year-old {profile.role.toLowerCase()} from {profile.city}.{' '}
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={contactUrl} icon={<ArrowUpRightIcon />}>
              Work with me
            </ButtonLink>
            <ButtonLink href="#work" variant="ghost">
              See viral reels
            </ButtonLink>
          </div>
        </div>

        <PhoneMock />
      </Container>
    </section>
  )
}
