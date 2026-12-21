import { motion, useReducedMotion } from 'framer-motion'
import { aboutPrinciples, githubSnapshot, profile } from '../data/content'
import { EASE } from '../lib/motion'
import SectionHead from './SectionHead'

const facts = [
  { value: String(githubSnapshot.repositories), label: 'Public repositories' },
  { value: '02', label: 'Software internships' },
  { value: "'26", label: 'B.E. CSE — expected' },
]

const services = [
  {
    title: 'Web development',
    body: 'Business websites for local shops, venues and startups — like JD Grand Hall and Sri Saraswathi Hotel, built fast and mobile-first.',
  },
  {
    title: 'AI & RAG systems',
    body: 'Chatbots and question-answering over your own records, grounded in retrieved evidence instead of made-up answers.',
  },
  {
    title: 'API & backend development',
    body: 'FastAPI services with authentication and clean database integration — the boring parts, shipped well.',
  },
  {
    title: 'Real-time applications',
    body: 'Live messaging and presence with Socket.IO — like Chatify, where updates reach everyone instantly.',
  },
]

export default function About() {
  const reduce = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reduce ? undefined : { opacity: 0, y: 22 },
    whileInView: reduce ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-10% 0px -10% 0px' },
    transition: { duration: 0.75, delay, ease: EASE },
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
        lede={profile.location}
      />

      <div className="mx-auto grid w-full max-w-[1560px] grid-cols-1 gap-12 px-gutter pt-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <motion.p
            className="max-w-[28ch] font-display text-[clamp(1.7rem,3vw,2.7rem)] leading-[1.22] font-medium text-balance"
            {...reveal()}
          >
            I build AI products where the model is one part — the retrieval, the backend and the
            interface decide whether answers are{' '}
            <em className="font-light text-signal italic">actually good</em>.
          </motion.p>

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
            className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-bone/16 bg-bone/16 sm:grid-cols-3"
            {...reveal(0.12)}
          >
            {facts.map((fact) => (
              <div key={fact.label} className="bg-pine p-6">
                <dd className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none font-medium">
                  {fact.value}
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
