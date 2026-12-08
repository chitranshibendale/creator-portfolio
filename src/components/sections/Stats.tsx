import { useCountUp } from '@/hooks/useCountUp'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/cn'
import { stats } from '@/lib/reels'
import type { Stat } from '@/types/content'
import { Container } from '@/components/ui/Container'

const ACCENTS = ['bg-flame', 'bg-lime', 'bg-lilac', 'bg-cream'] as const

function StatCard({ stat, accent, start }: { stat: Stat; accent: string; start: boolean }) {
  const value = useCountUp(stat.value, start)

  return (
    <div className={cn('rounded-[2rem] p-6 text-ink sm:p-8', accent)}>
      <p className="text-5xl font-extrabold tracking-tighter tabular-nums sm:text-6xl">
        {value.toFixed(stat.decimals ?? 0)}
        {stat.suffix}
      </p>
      <p className="mt-2 text-sm font-semibold tracking-wide uppercase opacity-70">{stat.label}</p>
    </div>
  )
}

export function Stats() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })

  if (stats.length === 0) return null

  return (
    <section aria-label="Audience statistics" className="pt-24 md:pt-32">
      <Container>
        <div ref={ref} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.label}
              stat={stat}
              accent={ACCENTS[i % ACCENTS.length] ?? 'bg-cream'}
              start={inView}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
