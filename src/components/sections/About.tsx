import { profile } from '@/config/profile'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const FACTS = [
  { label: 'Based in', value: profile.city },
  { label: 'Age', value: `${profile.age}` },
  { label: 'Creating', value: profile.niches.slice(0, 3).join(' · ') },
  { label: 'Languages', value: 'English · Hindi · Telugu' }, // TODO: confirm
] as const

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 py-24 md:py-32">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="About me" id="about-title">
            Real people. <span className="font-serif font-normal text-lilac italic">Real</span>{' '}
            reach.
          </SectionHeading>
          <div className="space-y-5 text-lg leading-relaxed text-pretty text-cream/75">
            {profile.bio.map((paragraph, i) => (
              <Reveal as="p" key={i} delay={i * 120}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 self-end">
          {FACTS.map((fact, i) => (
            <Reveal
              key={fact.label}
              delay={i * 90}
              className="rounded-3xl border border-cream/10 bg-ink-soft p-5 sm:p-6"
            >
              <dt className="text-xs font-semibold tracking-[0.18em] text-cream/50 uppercase">
                {fact.label}
              </dt>
              <dd className="mt-2 text-xl font-bold text-cream sm:text-2xl">{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
