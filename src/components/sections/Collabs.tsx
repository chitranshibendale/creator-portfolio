import { brandCollabs } from '@/lib/reels'
import { Container } from '@/components/ui/Container'
import { ReelPreviewCard } from '@/components/ui/ReelPreviewCard'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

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

        <ul className="grid items-start gap-6 md:grid-cols-2 lg:max-w-4xl">
          {brandCollabs.map((reel, i) => (
            <Reveal as="li" key={reel.id} delay={i * 120}>
              <ReelPreviewCard
                reel={reel}
                heading={reel.brand}
                subheading={reel.description}
                embedTitle={`${reel.brand ?? 'Brand'} collaboration reel on Instagram`}
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
