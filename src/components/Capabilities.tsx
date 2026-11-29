import { skillGroups } from '../data/skills'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-t border-ink/15 bg-paper-deep pb-[clamp(64px,9vw,130px)]"
    >
      <SectionHead index="02" hint="What I work with" title="Capabilities" />

      <div className="mx-auto w-full max-w-[1680px] px-gutter pt-2">
        <ul className="border-t border-ink/15">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} y={18}>
              <li className="grid gap-4 border-b border-ink/15 py-8 transition-[padding] duration-300 ease-expo hover:pl-2 md:grid-cols-12 md:gap-8 md:py-10 md:hover:pl-3">
                <h3 className="flex items-baseline gap-4 font-expanded text-[clamp(1.3rem,2.4vw,2.1rem)] leading-none font-extrabold tracking-[-0.01em] uppercase md:col-span-5">
                  <span className="font-mono text-[0.62rem] font-normal text-accent">
                    0{i + 1}
                  </span>
                  {group.title}
                </h3>
                <p className="max-w-[44ch] text-[0.95rem] leading-[1.7] text-ink/65 md:col-span-3">
                  {group.description}
                </p>
                <div className="flex flex-wrap gap-2 md:col-span-4">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-ink/15 px-3 py-1.5 font-mono text-[0.66rem] tracking-[0.06em] text-ink/65 uppercase transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
