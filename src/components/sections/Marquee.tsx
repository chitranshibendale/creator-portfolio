import { profile } from '@/config/profile'
import { SparkleIcon } from '@/components/icons'

/** How many times the list is repeated per half, so short lists still fill wide screens. */
const REPEAT = 2

/**
 * Infinite ticker of content niches. The track holds two identical halves and slides by -50%,
 * which makes the loop seamless.
 */
export function Marquee() {
  const half = Array.from({ length: REPEAT }, () => profile.niches).flat()
  const items = [...half, ...half]

  return (
    <div className="relative -mx-8 -rotate-2 overflow-hidden border-y-2 border-ink bg-lime py-4 select-none">
      <ul className="flex w-max motion-safe:animate-marquee" aria-label="Content niches">
        {items.map((niche, i) => (
          <li
            key={`${niche}-${i}`}
            aria-hidden={i >= profile.niches.length}
            className="flex items-center gap-6 pr-6 text-2xl font-extrabold tracking-tight whitespace-nowrap text-ink uppercase sm:text-3xl"
          >
            {niche}
            <SparkleIcon className="size-5 text-flame" />
          </li>
        ))}
      </ul>
    </div>
  )
}
