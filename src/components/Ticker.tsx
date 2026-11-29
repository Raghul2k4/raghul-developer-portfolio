import Asterisk from './Asterisk'

const items = [
  'RAG pipelines',
  'LLM integration',
  'FastAPI',
  'Prompt design',
  'Real-time systems',
  'Python',
  'React',
  'AI automation',
  'MongoDB',
  'JWT auth',
]

function TickerList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex items-center gap-8 px-4 py-4 md:gap-11 md:px-6" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-8 font-mono text-[0.78rem] tracking-[0.14em] whitespace-nowrap uppercase md:gap-11"
        >
          {item}
          <Asterisk className="w-3.5 animate-spin-slow text-accent" />
        </li>
      ))}
    </ul>
  )
}

export default function Ticker() {
  return (
    <div className="overflow-hidden border-y border-ink/15 bg-paper" aria-label="Skills ticker">
      <div className="flex w-max animate-ticker hover:[animation-play-state:paused]">
        <TickerList />
        <TickerList hidden />
      </div>
    </div>
  )
}
