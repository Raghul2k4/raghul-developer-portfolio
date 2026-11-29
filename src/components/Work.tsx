import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { featuredProject, projects, type Project } from '../data/projects'
import { EASE } from '../lib/motion'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

type RowProject = Project & { featured?: boolean }

function PanelLabel({ children }: { children: string }) {
  return (
    <h4 className="mb-3 font-mono text-[0.62rem] tracking-[0.12em] text-ink/45 uppercase">
      {children}
    </h4>
  )
}

function WorkRow({ project, index }: { project: RowProject; index: number }) {
  const [open, setOpen] = useState(false)
  const live = project.links[0]
  const panelId = `work-panel-${project.id}`

  return (
    <li className="border-b border-ink/15">
      <div className="relative grid grid-cols-[minmax(0,1fr)_44px] grid-rows-[auto_auto] gap-x-4 gap-y-1.5 py-6 transition-[padding] duration-300 ease-expo md:grid-cols-[clamp(44px,6vw,90px)_minmax(0,1fr)_auto_auto_56px] md:grid-rows-1 md:items-center md:gap-x-6 md:py-8 md:hover:pl-4">
        <button
          className="row-overlay"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? 'Hide' : 'Show'} details for ${project.name}`}
          onClick={() => setOpen((v) => !v)}
        />

        <span className="col-start-1 row-start-1 self-center font-mono text-[0.68rem] tracking-[0.1em] text-ink/40 md:row-auto">
          {String(index + 1).padStart(2, '0')}
        </span>

        <h3 className="col-start-1 row-start-2 font-expanded text-[clamp(1.45rem,4.2vw,3.6rem)] leading-[0.95] font-extrabold tracking-[-0.015em] uppercase md:col-start-2 md:row-start-1">
          {project.name}
          {project.featured && (
            <span className="ml-3 inline-block -translate-y-2 rounded-full border border-accent px-2.5 py-1 align-middle font-mono text-[0.56rem] tracking-[0.14em] text-accent">
              Featured
            </span>
          )}
        </h3>

        <p className="hidden font-mono text-[0.68rem] tracking-[0.1em] text-ink/55 uppercase md:col-start-3 md:row-start-1 md:block">
          {project.category}
        </p>

        {live ? (
          <a
            href={live.href}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 hidden items-center gap-1.5 rounded-full border border-ink/60 px-3.5 py-2 font-mono text-[0.62rem] tracking-[0.12em] uppercase transition-colors hover:border-accent hover:bg-accent hover:text-paper md:col-start-4 md:row-start-1 md:inline-flex"
          >
            Live
            <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
          </a>
        ) : (
          <span className="hidden md:col-start-4 md:block" aria-hidden="true" />
        )}

        <span
          aria-hidden="true"
          data-open={open}
          className="col-start-2 row-span-2 row-start-1 grid h-11 w-11 place-items-center self-center justify-self-end rounded-full border border-ink/15 transition-colors duration-300 md:col-start-5 md:row-span-1 data-[open=true]:border-ink data-[open=true]:bg-ink data-[open=true]:text-paper"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            className={`transition-transform duration-300 ease-expo ${open ? 'rotate-45' : ''}`}
          >
            <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="grid gap-9 pb-10 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-5">
                <PanelLabel>The problem</PanelLabel>
                <p className="text-[0.94rem] leading-[1.7] text-ink/65">{project.problem}</p>
                <div className="mt-7">
                  <PanelLabel>The build</PanelLabel>
                  <p className="text-[0.94rem] leading-[1.7] text-ink/65">{project.built}</p>
                </div>
              </div>

              <div className="md:col-span-4">
                <PanelLabel>Approach</PanelLabel>
                <ul>
                  {project.approach.map((step) => (
                    <li
                      key={step}
                      className="relative pl-5 text-[0.9rem] leading-[1.6] text-ink/65 before:absolute before:top-[0.55em] before:left-0 before:h-2 before:w-2 before:bg-accent before:content-['']"
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3">
                <PanelLabel>Stack</PanelLabel>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-ink/15 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.06em] text-ink/65 uppercase"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {live && (
                  <a
                    href={live.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-ink/60 px-3.5 py-2 font-mono text-[0.62rem] tracking-[0.12em] uppercase transition-colors hover:border-accent hover:bg-accent hover:text-paper"
                  >
                    Live
                    <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                  </a>
                )}

                {live?.note && (
                  <p className="mt-3 font-mono text-[0.62rem] leading-relaxed text-ink/45">
                    {live.note}
                  </p>
                )}

                {project.note && (
                  <p className="mt-5 flex gap-2 border-t border-dashed border-ink/20 pt-4 font-mono text-[0.64rem] leading-relaxed text-ink/45">
                    <span className="mt-px text-accent">※</span>
                    {project.note}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

const allProjects: RowProject[] = [{ ...featuredProject, featured: true }, ...projects]

export default function Work() {
  return (
    <section id="work" className="border-t border-ink/15 pb-[clamp(64px,9vw,130px)]">
      <SectionHead index="03" hint="Selected work — 2024 to 2026" title="Work" sup="06" />

      <div className="mx-auto w-full max-w-[1680px] px-gutter pt-2">
        <Reveal y={16}>
          <ul className="border-t border-ink/15">
            {allProjects.map((project, i) => (
              <WorkRow key={project.id} project={project} index={i} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
