import Reveal from './Reveal'
import SectionHead from './SectionHead'

const facts = [
  { value: '26', label: 'Public repositories' },
  { value: '02', label: 'Software internships' },
  { value: "'26", label: 'B.E. CSE graduate' },
]

const principles = [
  {
    title: 'Evidence over vibes',
    body: 'A model that answers from retrieved records beats one that answers from memory. Retrieval first, generation second.',
  },
  {
    title: 'Ship the boring parts well',
    body: 'Auth, APIs, schemas, deploys. Reliability is a feature — the demo only counts if it survives real usage.',
  },
  {
    title: 'Learn in public',
    body: 'Twenty-six public repositories, from RAG bots to Flutter apps. Every project is a rep, every rep compounds.',
  },
]

export default function About() {
  return (
    <section id="about" className="border-t border-ink/15 pb-[clamp(64px,9vw,130px)]">
      <SectionHead index="01" hint="Who I am" title="About" />

      <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 gap-12 px-gutter pt-2 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="max-w-[26ch] text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.28] font-medium tracking-[-0.015em] text-balance">
              I build AI products where the model is one part — the retrieval, the backend and the
              interface decide whether answers are{' '}
              <em className="font-serif text-[1.1em] text-accent italic">actually good</em>.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-9 max-w-[58ch] leading-[1.75] text-ink/65">
              <p>
                I'm Rakul — an AI developer from Nazareth, Tamil Nadu. My work sits where large
                language models meet real systems: database-connected retrieval workflows, FastAPI
                services, prompt design and LLM evaluation.
              </p>
              <p className="mt-3.5">
                Currently an AI Developer Intern at Entrans Technologies. Previously built REST
                integrations and web features at Feathers Software & Technology, and shipped
                freelance sites for local businesses along the way.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-12 grid grid-cols-1 gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-paper p-5 md:p-6">
                  <strong className="block font-expanded text-[clamp(1.9rem,3.4vw,3rem)] leading-none font-extrabold tracking-[-0.02em]">
                    {fact.value}
                  </strong>
                  <span className="mt-3 block font-mono text-[0.62rem] tracking-[0.1em] text-ink/50 uppercase">
                    {fact.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <ul className="border-t border-ink/15">
            {principles.map((principle, i) => (
              <li
                key={principle.title}
                className="grid gap-2 border-b border-ink/15 py-5 transition-[padding] duration-300 ease-expo hover:pl-3"
              >
                <h3 className="flex items-baseline gap-3 text-[1.06rem] font-semibold tracking-[-0.01em]">
                  <span className="font-mono text-[0.62rem] font-normal text-accent">
                    0{i + 1}
                  </span>
                  {principle.title}
                </h3>
                <p className="text-[0.9rem] leading-relaxed text-ink/65">{principle.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
