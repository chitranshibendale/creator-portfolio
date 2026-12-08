import { brandCollabs } from '@/lib/reels'
import { Container } from '@/components/ui/Container'
import { ReelCard } from '@/components/ui/ReelCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Paid brand collaborations. Uses the same grid as the viral reels so card sizes match. */
export function Collabs() {
  if (brandCollabs.length === 0) return null

  return (
    <section id="collabs" aria-labelledby="collabs-title" className="scroll-mt-20 py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Brand collabs" id="collabs-title">
          Brands I&apos;ve <span className="font-serif font-normal text-lime italic">created</span>{' '}
          with.
        </SectionHeading>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {brandCollabs.map((reel, i) => (
            <Reveal as="li" key={reel.id} delay={i * 80}>
              <ReelCard reel={reel} label={reel.brand ?? 'Brand collab'} />
              <p className="mt-3 font-bold text-cream">{reel.brand}</p>
              {reel.description && <p className="text-sm text-cream/60">{reel.description}</p>}
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
