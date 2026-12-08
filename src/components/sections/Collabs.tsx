import { formatViews } from '@/lib/format'
import { instagramReelUrl } from '@/lib/links'
import { brandCollabs } from '@/lib/reels'
import { Container } from '@/components/ui/Container'
import { InstagramEmbed } from '@/components/ui/InstagramEmbed'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowUpRightIcon } from '@/components/icons'

/** Paid brand collaborations, shown with Instagram's own player so brands see the real work. */
export function Collabs() {
  if (brandCollabs.length === 0) return null

  return (
    <section id="collabs" aria-labelledby="collabs-title" className="scroll-mt-20 py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Brand collabs" id="collabs-title">
          Brands I&apos;ve <span className="font-serif font-normal text-lime italic">created</span>{' '}
          with.
        </SectionHeading>

        <ul className="grid items-start gap-6 sm:grid-cols-2 lg:max-w-4xl">
          {brandCollabs.map((reel, i) => (
            <Reveal as="li" key={reel.id} delay={i * 120}>
              <article className="overflow-hidden rounded-[2rem] bg-ink-soft ring-1 ring-cream/10">
                <header className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-cream">
                      {reel.brand}
                    </h3>
                    {reel.description && (
                      <p className="text-sm text-cream/60">{reel.description}</p>
                    )}
                  </div>
                  {reel.views !== undefined && (
                    <span className="shrink-0 rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink">
                      {formatViews(reel.views)} views
                    </span>
                  )}
                </header>

                <InstagramEmbed
                  reelId={reel.id}
                  title={`${reel.brand ?? 'Brand'} collaboration reel on Instagram`}
                />

                <a
                  href={instagramReelUrl(reel.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between px-5 font-semibold text-cream transition-colors hover:text-lime"
                >
                  Watch on Instagram
                  <ArrowUpRightIcon className="size-5" />
                </a>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
