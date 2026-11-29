import Asterisk from './Asterisk'

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer id="footer" className="overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-3 border-t border-paper/20 px-gutter py-6">
        <span className="font-mono text-[0.62rem] tracking-[0.1em] text-paper/50 uppercase">
          © 2026 Rakul R — designed &amp; built from scratch
        </span>
        <span className="hidden font-mono text-[0.62rem] tracking-[0.1em] text-paper/50 uppercase md:inline">
          8.97° N, 77.80° E — Tamil Nadu, India
        </span>
        <button
          onClick={toTop}
          className="font-mono text-[0.62rem] tracking-[0.1em] text-paper/60 uppercase transition-colors hover:text-paper"
        >
          Back to top ↑
        </button>
      </div>

      <div
        aria-hidden="true"
        className="translate-y-[0.14em] text-center font-expanded text-[clamp(4.4rem,19.5vw,21rem)] leading-[0.76] font-extrabold tracking-[-0.01em] whitespace-nowrap text-stroke-paper select-none"
      >
        Rakul R
        <Asterisk className="mx-[0.04em] inline-block w-[0.42em] text-accent" />
      </div>
    </footer>
  )
}
