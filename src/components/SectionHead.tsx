import MaskLine from './MaskLine'

export default function SectionHead({
  index,
  hint,
  title,
  sup,
  invert = false,
}: {
  index: string
  hint: string
  title: string
  sup?: string
  invert?: boolean
}) {
  return (
    <div className="mx-auto w-full max-w-[1680px] px-gutter pt-6">
      <div className="flex items-baseline justify-between gap-4 pb-7 md:pb-12">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-accent">
          ( {index} )
        </p>
        <p
          className={`font-mono text-[0.68rem] uppercase tracking-[0.1em] ${
            invert ? 'text-paper/50' : 'text-ink/45'
          }`}
        >
          {hint}
        </p>
      </div>
      <h2 className="font-expanded text-[clamp(2.6rem,7.4vw,7.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.015em]">
        <MaskLine>
          {title}
          {sup && <sup>{sup}</sup>}
        </MaskLine>
      </h2>
    </div>
  )
}
