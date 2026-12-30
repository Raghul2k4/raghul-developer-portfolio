import { Sparkle } from 'lucide-react'

/** Infinite text ribbon. Decorative copy is duplicated aria-hidden; the
 *  animation rests under reduced motion and pauses on hover. */
export default function Marquee({ items }: { items: readonly string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-6 font-display text-[clamp(1.1rem,2.2vw,1.7rem)] font-medium whitespace-nowrap text-bone/80">
            {item}
          </span>
          <Sparkle size={16} className="shrink-0 text-signal" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="group relative overflow-hidden border-y border-bone/12 bg-pine py-4" aria-label={items.join(', ')}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
