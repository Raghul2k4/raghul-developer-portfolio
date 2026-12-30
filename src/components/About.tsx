import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/content'
import { aboutPrinciples, githubSnapshot, profile } from '../data/content'
import { EASE } from '../lib/motion'
import SectionHead from './SectionHead'

const facts = [
  { value: githubSnapshot.repositories, label: 'Public repositories', suffix: '' },
  { value: projects.length + 1, label: 'Selected builds shown', suffix: '' },
  { value: 2, label: 'Software internships', suffix: '' },
  { value: 26, label: "B.E. CSE — graduating '26", suffix: '' },
]

const services = [
  {
    title: 'AI agents & RAG systems',
    body: 'Multi-agent workflows and chatbots grounded in your own records — like the Multi-Agent Command Center and the RAG Chatbot.',
  },
  {
    title: 'SaaS & backend platforms',
    body: 'Multi-tenant products with auth, payments and dashboards — FastAPI or Node/Express, like GymFlow SaaS and AI Customer Assist.',
  },
  {
    title: 'Mobile apps (Flutter)',
    body: 'Android apps with server-validated actions — geofenced attendance in Attendly, community help in NEEDS.',
  },
  {
    title: 'Business websites',
    body: 'Fast, mobile-first sites for local businesses — like JD Grand Hall and Sri Saraswathi Hotel in Nazareth.',
  },
]

/** Counts up to `target` the first time it scrolls into view. */
function CountUp({ target, reduce }: { target: number; reduce: boolean | null }) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px -15% 0px' })
  const [n, setN] = useState(reduce ? target : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1300)
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduce, target])
  return <span ref={ref}>{n}</span>
}

/** One word of the statement; its opacity is scrubbed by scroll progress. */
function Word({
  progress,
  range,
  children,
  accent,
}: {
  progress: MotionValue<number>
  range: [number, number]
  children: string
  accent?: boolean
}) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className={accent ? 'font-light text-signal italic' : undefined}>
      {children}{' '}
    </motion.span>
  )
}

const STATEMENT: { text: string; accent?: boolean }[] = [
  { text: 'I' }, { text: 'build' }, { text: 'AI' }, { text: 'products' }, { text: 'where' },
  { text: 'the' }, { text: 'model' }, { text: 'is' }, { text: 'one' }, { text: 'part' },
  { text: '—' }, { text: 'the' }, { text: 'retrieval,' }, { text: 'the' }, { text: 'backend' },
  { text: 'and' }, { text: 'the' }, { text: 'interface' }, { text: 'decide' }, { text: 'whether' },
  { text: 'answers' }, { text: 'are' }, { text: 'actually', accent: true }, { text: 'good.', accent: true },
]

export default function About() {
  const reduce = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reduce ? undefined : { opacity: 0, y: 22 },
    whileInView: reduce ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-10% 0px -10% 0px' },
    transition: { duration: 0.75, delay, ease: EASE },
  })

  const statementRef = useRef<HTMLParagraphElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'end 0.45'],
  })

  return (
    <section id="about" className="pb-[clamp(72px,9vw,130px)]">
      <SectionHead
        index="02"
        title={
          <>
            About <em className="font-light text-signal italic">Rakul</em>
          </>
        }
        word="About"
        lede={profile.location}
      />

      <div className="mx-auto grid w-full max-w-[1560px] grid-cols-1 gap-12 px-gutter pt-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p
            ref={statementRef}
            className="max-w-[28ch] font-display text-[clamp(1.7rem,3vw,2.7rem)] leading-[1.22] font-medium text-balance"
          >
            {reduce
              ? 'I build AI products where the model is one part — the retrieval, the backend and the interface decide whether answers are actually good.'
              : STATEMENT.map((w, i) => (
                  <Word
                    key={i}
                    progress={scrollYProgress}
                    range={[i / STATEMENT.length, (i + 1) / STATEMENT.length]}
                    accent={w.accent}
                  >
                    {w.text}
                  </Word>
                ))}
          </p>

          <motion.div
            className="mt-9 max-w-[58ch] leading-[1.75] text-bone/70"
            {...reveal(0.08)}
          >
            <p>
              I&rsquo;m Rakul (raghul2k4) — a freelance AI and web developer in Nazareth, Tamil
              Nadu. My work sits where large language models meet real systems: database-connected
              retrieval workflows, FastAPI services, prompt design and LLM evaluation.
            </p>
            <p className="mt-4">
              Currently an AI Developer Intern at Entrans Technologies. Previously built REST
              integrations and web features at Feathers Software &amp; Technology, and shipped
              freelance websites for local businesses in Nazareth and beyond along the way.
            </p>
          </motion.div>

          <motion.dl
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-bone/16 bg-bone/16 lg:grid-cols-4"
            {...reveal(0.12)}
          >
            {facts.map((fact) => (
              <div key={fact.label} className="bg-pine p-6">
                <dd className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none font-medium">
                  <CountUp target={fact.value} reduce={reduce} />
                  {fact.suffix}
                </dd>
                <dt className="pt-3 text-[0.78rem] font-bold tracking-wide text-bone/70 uppercase">
                  {fact.label}
                </dt>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div className="lg:col-span-5" {...reveal(0.1)}>
          <h3 className="pb-4 text-[0.8rem] font-bold tracking-wide text-bone/70 uppercase">
            How I work
          </h3>
          <ol className="border-t border-bone/15">
            {aboutPrinciples.map((p, i) => (
              <li key={p.title} className="border-b border-bone/15 py-5">
                <h4 className="flex items-baseline gap-3 text-[1.05rem] font-bold">
                  <span className="font-mono text-[0.72rem] font-medium text-signal">
                    0{i + 1}
                  </span>
                  {p.title}
                </h4>
                <p className="pt-1.5 pl-8 text-[0.92rem] leading-relaxed text-bone/65">{p.body}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>

      <motion.div className="mx-auto w-full max-w-[1560px] px-gutter pt-14" {...reveal(0.05)}>
        <h3 className="text-[0.8rem] font-bold tracking-wide text-bone/70 uppercase">
          Freelance services — Nazareth &amp; remote
        </h3>
        <p className="mt-3 max-w-[62ch] leading-[1.75] text-bone/70">
          As a freelance developer in Nazareth, I help local businesses and remote clients turn
          an idea into a working product — a website, an AI workflow, or the backend behind it.
        </p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.title} className="rounded-md border border-bone/16 bg-pine p-6">
              <h4 className="font-display text-[1.15rem] leading-tight font-semibold">{s.title}</h4>
              <p className="pt-2 text-[0.92rem] leading-relaxed text-bone/65">{s.body}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
