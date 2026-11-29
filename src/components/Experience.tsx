import { experiences } from '../data/profile'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

function AsideCard({
  label,
  note,
  children,
}: {
  label: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <div className="border border-ink/15 bg-paper p-6">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <p className="font-mono text-[0.62rem] tracking-[0.12em] text-ink/45 uppercase">{label}</p>
        {note && (
          <p className="font-mono text-[0.62rem] tracking-[0.12em] text-accent uppercase">{note}</p>
        )}
      </div>
      {children}
    </div>
  )
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-ink/15 bg-paper-deep pb-[clamp(64px,9vw,130px)]"
    >
      <SectionHead index="04" hint="Where I've worked" title="Experience" />

      <div className="mx-auto grid w-full max-w-[1680px] grid-cols-1 gap-12 px-gutter pt-2 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <Reveal y={16}>
          <ul className="border-t border-ink/15">
            {experiences.map((entry) => (
              <li
                key={entry.id}
                className="grid gap-3 border-b border-ink/15 py-7 transition-[padding] duration-300 ease-expo hover:pl-2 md:grid-cols-[clamp(90px,12vw,160px)_minmax(0,1fr)_auto] md:items-baseline md:gap-8 md:py-9 md:hover:pl-3"
              >
                <span className="font-mono text-[0.68rem] tracking-[0.1em] text-ink/45 uppercase">
                  {entry.period ?? '—'}
                </span>

                <div>
                  <h3 className="font-expanded text-[clamp(1.15rem,2.2vw,1.8rem)] leading-tight font-extrabold tracking-[-0.01em] uppercase">
                    {entry.role}
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-ink/65">
                    {entry.company}
                    {entry.location ? ` — ${entry.location}` : ''}
                  </p>
                  {entry.summary && (
                    <p className="mt-3 max-w-[64ch] text-[0.9rem] leading-relaxed text-ink/65">
                      {entry.summary}
                    </p>
                  )}
                  {entry.points.length > 0 && (
                    <ul className="mt-3.5 grid gap-1.5">
                      {entry.points.map((point) => (
                        <li
                          key={point}
                          className="relative pl-5 text-[0.88rem] leading-[1.6] text-ink/65 before:absolute before:top-[0.6em] before:left-0 before:h-[7px] before:w-[7px] before:bg-accent before:content-['']"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <span
                  className={`inline-flex items-center gap-2 justify-self-start rounded-full border px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.12em] uppercase md:justify-self-end ${
                    entry.current ? 'border-accent text-accent' : 'border-ink/15 text-ink/60'
                  }`}
                >
                  {entry.current && (
                    <i className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
                  )}
                  {entry.badge}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="flex w-full flex-col gap-4 self-start lg:sticky lg:top-24">
          <Reveal y={18}>
            <AsideCard label="Education" note="2022 — 2026">
              <h3 className="text-[1.12rem] leading-snug font-semibold tracking-[-0.01em]">
                B.E. Computer Science &amp; Engineering
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink/65">
                Satyam College of Engineering and Technology — Anna University, Nagercoil
              </p>
              <p className="mt-3.5 border-t border-dashed border-ink/20 pt-3 font-mono text-[0.62rem] tracking-[0.1em] text-ink/45 uppercase">
                Status — Expected 2026
              </p>
            </AsideCard>
          </Reveal>

          <Reveal y={18} delay={0.05}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <AsideCard label="Certification">
                <h3 className="text-[1.12rem] leading-snug font-semibold tracking-[-0.01em]">
                  Python Certification
                </h3>
                <p className="mt-1.5 text-[0.88rem] text-ink/65">Kalvi Institution</p>
              </AsideCard>

              <AsideCard label="Languages">
                <ul className="flex flex-col gap-2 text-[0.9rem] text-ink/65">
                  <li className="flex items-baseline gap-2.5">
                    <span className="text-accent">—</span>Tamil · Native
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="text-accent">—</span>English · Fluent
                  </li>
                </ul>
              </AsideCard>
            </div>
          </Reveal>

          <Reveal y={18} delay={0.1}>
            <AsideCard label="GitHub snapshot" note="Oct 2026">
              <strong className="block font-expanded text-[2.6rem] leading-none font-extrabold tracking-[-0.02em]">
                26
              </strong>
              <p className="mt-1.5 text-[0.88rem] text-ink/65">public repositories, all open source</p>
              <p className="mt-3.5 border-t border-dashed border-ink/20 pt-3 font-mono text-[0.62rem] tracking-[0.1em] text-ink/45 uppercase">
                Dart · JavaScript · Python · HTML
              </p>
            </AsideCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
