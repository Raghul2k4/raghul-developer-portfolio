import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { EASE } from '../lib/motion'
import Asterisk from './Asterisk'

const meta = [
  { label: 'Based in', value: 'Nazareth, Tamil Nadu', sub: 'India — UTC+5:30 IST' },
  { label: 'Focus', value: 'LLMs · RAG · FastAPI', sub: 'Retrieval-first AI' },
  { label: 'Currently', value: 'AI Developer Intern', sub: profile.current.company },
  { label: 'Status', value: 'Open to opportunities', sub: 'B.E. CSE — Class of 2026' },
]

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])
  const y = useTransform(scrollYProgress, [0, 1], [0, 110])

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-[calc(66px+clamp(24px,5vh,64px))]"
    >
      <div className="mx-auto w-full max-w-[1680px] px-gutter">
        <motion.div
          style={reduce ? undefined : { y }}
          className="flex flex-wrap items-baseline justify-between gap-x-7 gap-y-2 pb-5"
        >
          <p className="flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.1em] text-accent uppercase">
            <i className="h-[7px] w-[7px] animate-blink rounded-full bg-accent" />
            Open to opportunities — 2026
          </p>
          <p className="hidden font-mono text-[0.68rem] tracking-[0.1em] text-ink/45 uppercase max-sm:hidden">
            Nazareth, Tamil Nadu — 8.97° N, 77.80° E
          </p>
        </motion.div>

        <h1 aria-label="Rakul R">
          <span className="mask">
            <motion.span
              className="inline-block will-change-transform"
              initial={reduce ? undefined : { y: '112%' }}
              animate={reduce ? undefined : { y: '0%' }}
              transition={{ duration: 1.05, delay: 0.15, ease: EASE }}
            >
              <span className="flex items-start font-expanded text-[clamp(3.6rem,14.2vw,13.8rem)] leading-[0.84] font-extrabold tracking-[-0.02em] uppercase">
                Rakul R
                <motion.span
                  aria-hidden="true"
                  className="mt-[0.1em] ml-[0.05em] w-[0.4em] flex-none text-accent"
                  style={reduce ? undefined : { rotate }}
                >
                  <Asterisk className="w-full" />
                </motion.span>
              </span>
            </motion.span>
          </span>
        </h1>

        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 pt-6 pb-9 md:pb-12">
          <motion.p
            className="max-w-[24ch] text-[clamp(1.35rem,2.9vw,2.6rem)] leading-[1.12] font-medium tracking-[-0.02em]"
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            Building intelligent systems that answer from{' '}
            <em className="font-serif text-[1.08em] text-accent italic">evidence</em>, not memory.
          </motion.p>

          <motion.p
            className="max-w-[44ch] text-[0.96rem] leading-[1.65] text-ink/65"
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
          >
            AI developer working across LLM integration, retrieval-augmented generation, FastAPI
            backends and real-time product engineering. Currently interning at{' '}
            {profile.current.company}.
          </motion.p>
        </div>

        <motion.dl
          className="grid grid-cols-1 gap-y-4 border-t border-ink/15 pt-5 pb-7 md:grid-cols-4"
          initial={reduce ? undefined : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
        >
          {meta.map((cell, i) => (
            <div
              key={cell.label}
              className={`md:border-l md:border-ink/15 md:pl-5 ${i === 0 ? 'md:border-l-0 md:pl-0' : ''} ${i > 1 ? 'max-md:border-l-0' : ''}`}
            >
              <dt className="mb-2 font-mono text-[0.62rem] tracking-[0.1em] text-ink/45 uppercase">
                {cell.label}
              </dt>
              <dd className="text-[0.94rem] leading-snug font-medium">
                {cell.value}
                <span className="block font-mono text-[0.62rem] font-normal text-ink/45">
                  {cell.sub}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
