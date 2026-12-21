import { ArrowUp } from 'lucide-react'
import { navItems, profile } from '../data/content'
import { scrollToId, scrollToTop } from '../lib/scroll'

export default function Footer() {
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <footer className="border-t border-bone/12">
      <div className="mx-auto w-full max-w-[1560px] px-gutter py-10">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="font-display text-[1.5rem] font-semibold">
              Rakul&nbsp;R<span className="text-signal">.</span>
            </p>
            <p className="pt-2 max-w-[34ch] text-[0.88rem] leading-relaxed text-bone/60">
              Freelance {profile.role} in Nazareth, Tamil Nadu — retrieval-augmented systems,
              FastAPI backends and real-time applications.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    className="draw-link inline-flex min-h-[44px] items-center text-[0.9rem] font-semibold text-bone/75 hover:text-bone"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-1 text-[0.9rem]">
            <a
              href={`mailto:${profile.email}`}
              className="draw-link inline-flex min-h-[44px] items-center font-semibold break-all"
            >
              {profile.email}
            </a>
            <a href={`tel:${profile.phoneHref}`} className="draw-link inline-flex min-h-[44px] items-center text-bone/75">
              {profile.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-bone/12 pt-6 text-[0.8rem] text-bone/70">
          <p>© 2026 Rakul R — Nazareth, Tamil Nadu, India</p>
          <p>Built with React, TypeScript and Tailwind CSS</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-bold text-bone/75 transition-colors hover:text-signal"
          >
            Back to top
            <ArrowUp size={14} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
