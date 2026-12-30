import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { GithubIcon } from './icons'
import { useEffect, useState, type ReactNode } from 'react'
import { profile } from '../data/content'
import { EASE } from '../lib/motion'
import { scrollToId } from '../lib/scroll'
import Magnetic from './Magnetic'
import RetrievalField from './RetrievalField'

function MaskLine({
  children,
  delay = 0,
  reduce,
  active,
}: {
  children: ReactNode
  delay?: number
  reduce: boolean | null
  active: boolean
}) {
  return (
    <span className="block overflow-hidden pb-[0.18em] -mb-[0.12em]">
      <motion.span
        className="block will-change-transform"
        initial={reduce ? false : { y: '108%' }}
        animate={reduce || active ? { y: '0%' } : { y: '108%' }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const ROTATING = [
  'multi-agent systems',
  'RAG chatbots',
  'FastAPI backends',
  'Flutter apps',
  'real-time products',
] as const

/** Cycles what he's currently building — rests under reduced motion. */
function RotatingBuild({ reduce }: { reduce: boolean | null }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((v) => (v + 1) % ROTATING.length), 2400)
    return () => clearInterval(id)
  }, [reduce])
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2 font-mono text-[0.82rem] text-bone/70">
      <span className="text-signal">&gt;_</span> currently_building:
      {reduce ? (
        <span className="font-semibold text-bone">{ROTATING[0]}</span>
      ) : (
        <span className="relative inline-block min-h-[1.4em] overflow-hidden font-semibold text-bone">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={i}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-110%', opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="inline-block"
            >
              {ROTATING[i]}
            </motion.span>
          </AnimatePresence>
          <span className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-signal" aria-hidden="true" />
        </span>
      )}
    </span>
  )
}

export default function Hero({ ready = true }: { ready?: boolean }) {
  const reduce = useReducedMotion()

  const fade = (delay: number) => ({
    initial: reduce ? undefined : ready ? { opacity: 0, y: 18 } : { opacity: 0, y: 18 },
    animate: reduce ? undefined : ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 0.8, delay, ease: EASE },
  })

  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <RetrievalField />

      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-gutter pt-[120px] pb-10">
        <motion.div
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-6"
          {...fade(0.05)}
        >
          <p className="flex items-center gap-2.5 text-[0.85rem] font-semibold text-bone/80">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" />
            {profile.availability}
          </p>
          <p className="font-mono text-[0.7rem] tracking-wide text-bone/70 uppercase">
            {profile.current.title} @ {profile.current.company}
          </p>
        </motion.div>

        <h1 className="font-display text-[clamp(3.2rem,10vw,9.25rem)] leading-[1.0] font-medium tracking-[-0.015em]">
          <span className="sr-only">Rakul R — AI Developer. </span>
          <span aria-hidden="true">
            <MaskLine delay={0.12} reduce={reduce} active={ready}>
              Rakul&nbsp;R<span className="text-signal">.</span>
            </MaskLine>
            <MaskLine delay={0.26} reduce={reduce} active={ready}>
              <em className="font-light text-signal italic">AI Developer</em>
            </MaskLine>
          </span>
        </h1>

        <div className="grid items-end gap-8 pt-8 md:grid-cols-12">
          <motion.p
            className="max-w-[54ch] text-[1.05rem] leading-[1.7] text-bone/75 md:col-span-6"
            {...fade(0.55)}
          >
            {profile.summary} Based in {profile.locationShort}, currently interning at{' '}
            {profile.current.company}.
            <span className="mt-4 block">
              <RotatingBuild reduce={reduce} />
            </span>
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-self-end"
            {...fade(0.68)}
          >
            <Magnetic>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('work')
                }}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-signal px-7 text-[0.95rem] font-bold text-spruce transition-[background-color] duration-300 hover:bg-bone"
              >
                View my work
                <ArrowDown size={16} strokeWidth={2.4} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('contact')
                }}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-bone/35 px-7 text-[0.95rem] font-bold text-bone transition-colors duration-300 hover:border-signal hover:text-signal"
              >
                Contact me
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-bone/15 pt-6 pb-2"
          {...fade(0.82)}
        >
          <span className="text-[0.85rem] text-bone/60">
            Nazareth, Tamil Nadu, India — UTC+5:30
          </span>
          <span className="text-[0.85rem] font-semibold text-bone/80">LLMs · RAG · FastAPI</span>
          <a
            href={profile.resumeHref}
            download="Rakul-R-Resume.pdf"
            className="draw-link inline-flex min-h-[44px] items-center gap-2 text-[0.9rem] font-bold text-bone"
          >
            <Download size={15} strokeWidth={2.2} aria-hidden="true" />
            Résumé (PDF)
          </a>
          <span className="ml-auto flex items-center gap-2 md:gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email Rakul R at ${profile.email}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-bone/25 px-4 text-[0.82rem] font-semibold transition-colors hover:border-signal hover:text-signal"
            >
              Email
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Rakul R on GitHub"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-bone/25 px-4 text-[0.82rem] font-semibold transition-colors hover:border-signal hover:text-signal"
              >
                <GithubIcon size={14} />
                GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Rakul R on LinkedIn"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-bone/25 px-4 text-[0.82rem] font-semibold transition-colors hover:border-signal hover:text-signal"
              >
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            <a
              href={`tel:${profile.phoneHref}`}
              aria-label={`Call Rakul R at ${profile.phoneDisplay}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-bone/25 px-4 font-mono text-[0.78rem] transition-colors hover:border-signal hover:text-signal"
            >
              {profile.phoneDisplay}
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  )
}
