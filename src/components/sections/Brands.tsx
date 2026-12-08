import { profile } from '@/config/profile'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Wall of past collaborations. Renders nothing until brands are added to the profile config. */
export function Brands() {
  if (profile.brands.length === 0) return null

  return (
    <section aria-labelledby="brands-title" className="py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Trusted by" id="brands-title">
          Brands I&apos;ve <span className="font-serif font-normal text-lime italic">created</span>{' '}
          with.
        </SectionHeading>
        <ul className="flex flex-wrap gap-3">
          {profile.brands.map((brand, i) => (
            <Reveal
              as="li"
              key={brand}
              delay={i * 60}
              className="rounded-full border border-cream/15 px-6 py-3 text-lg font-bold text-cream transition-colors hover:border-lime hover:text-lime"
            >
              {brand}
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
