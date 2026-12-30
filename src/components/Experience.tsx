import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { EASE } from '../lib/motion'
import {
  certification,
  education,
  experiences,
  githubSnapshot,
  languages,
} from '../data/content'
import SectionHead from './SectionHead'

function AsideCard({
  label,
  note,
  children,
}: {
  label: string
  note?: string
  children: ReactNode
}) {
  return (
    <div className="rounded-md border border-bone/16 bg-pine p-6">
      <div className="flex items-baseline justify-between gap-3 pb-4">
        <h3 className="text-[0.78rem] font-bold tracking-wide text-bone/70 uppercase">{label}</h3>
        {note && <span className="font-mono text-[0.7rem] text-signal">{note}</span>}
      </div>
      {children}
    </div>
  )
}

export default function Experience() {
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLUListElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.75', 'end 0.55'],
  })

  return (
    <section id="experience" className="pb-[clamp(72px,9vw,130px)]">
      <SectionHead
        index="04"
        title={
          <>
            Experience <em className="font-light text-signal italic">&amp; education</em>
          </>
        }
        word="Journey"
        lede="Where I've worked and studied"
      />

      <div className="mx-auto grid w-full max-w-[1560px] grid-cols-1 gap-12 px-gutter pt-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <ul ref={listRef} className="relative border-t border-bone/15 pl-8 md:pl-10">
          <div className="absolute top-0 bottom-0 left-3 w-px bg-bone/12" aria-hidden="true">
            <motion.div
              className="h-full w-full origin-top bg-signal"
              style={reduce ? { scaleY: 1 } : { scaleY: scrollYProgress }}
              aria-hidden="true"
            />
          </div>
          {experiences.map((entry) => (
            <motion.li
              key={entry.id}
              initial={reduce ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ duration: 0.65, ease: EASE }}
              className="relative grid gap-3 border-b border-bone/15 py-8 md:grid-cols-[130px_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
            >
              <span
                className={`absolute top-[42px] -left-[26px] h-[13px] w-[13px] rounded-full border-2 md:-left-[34px] ${
                  entry.current ? 'border-signal bg-signal' : 'border-bone/50 bg-spruce'
                }`}
                aria-hidden="true"
              />
              <span className="font-mono text-[0.75rem] text-bone/70">
                {entry.period ?? 'Internship'}
              </span>
              <div>
                <h3 className="font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-tight font-medium">
                  {entry.role}
                </h3>
                <p className="pt-1.5 text-[0.95rem] font-semibold text-bone/80">
                  {entry.company}
                  {'location' in entry && entry.location ? ` — ${entry.location}` : ''}
                </p>
                <p className="max-w-[62ch] pt-2.5 text-[0.93rem] leading-[1.7] text-bone/70">
                  {entry.summary}
                </p>
                {entry.points.length > 0 && (
                  <ul className="grid max-w-[62ch] gap-2 pt-3">
                    {entry.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-5 text-[0.9rem] leading-[1.6] text-bone/70 before:absolute before:top-[0.55em] before:left-0 before:h-1.5 before:w-1.5 before:bg-signal before:content-['']"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <span
                className={`inline-flex min-h-[32px] items-center gap-2 justify-self-start rounded-full border px-3 text-[0.72rem] font-bold tracking-wide uppercase md:justify-self-end ${
                  entry.current ? 'border-signal text-signal' : 'border-bone/30 text-bone/65'
                }`}
              >
                {entry.current && (
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" aria-hidden="true" />
                )}
                {entry.badge}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 self-start lg:sticky lg:top-24">
          <AsideCard label="Education" note={education.period}>
            <p className="text-[1.08rem] leading-snug font-bold">{education.degree}</p>
            <p className="pt-2 text-[0.9rem] leading-relaxed text-bone/70">
              {education.institution} — {education.university}
              <br />
              {education.location}
            </p>
            <p className="mt-4 border-t border-bone/15 pt-3 font-mono text-[0.7rem] tracking-wide text-bone/70 uppercase">
              Status — {education.status}
            </p>
          </AsideCard>

          <AsideCard label="Certification">
            <p className="text-[1.08rem] leading-snug font-bold">{certification.title}</p>
            <p className="pt-1 text-[0.9rem] text-bone/70">{certification.issuer}</p>
          </AsideCard>

          <AsideCard label="Languages">
            <ul className="flex flex-col gap-1.5 text-[0.92rem] text-bone/75">
              {languages.map((language) => (
                <li key={language}>
                  <span className="pr-2.5 text-signal" aria-hidden="true">
                    —
                  </span>
                  {language}
                </li>
              ))}
            </ul>
          </AsideCard>

          <AsideCard label="GitHub snapshot" note="Dec 2026">
            <p className="font-display text-[2.6rem] leading-none font-medium">
              {githubSnapshot.repositories}
            </p>
            <p className="pt-1.5 text-[0.9rem] text-bone/70">public repositories, all open source</p>
            <p className="mt-4 border-t border-bone/15 pt-3 font-mono text-[0.7rem] tracking-wide text-bone/70 uppercase">
              {githubSnapshot.languages.join(' · ')}
            </p>
          </AsideCard>
        </div>
      </div>
    </section>
  )
}
