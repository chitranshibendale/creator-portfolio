import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  children: ReactNode
  id?: string
}

export function SectionHeading({ eyebrow, children, id }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-[0.2em] text-flame uppercase">
        <span className="h-px w-8 bg-flame" aria-hidden />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-4xl leading-[0.95] font-extrabold tracking-tight text-balance text-cream sm:text-5xl md:text-6xl"
      >
        {children}
      </h2>
    </Reveal>
  )
}
