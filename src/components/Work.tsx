import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import {
  categoryFilters,
  featuredProject,
  projects,
  ragPipeline,
  type Project,
  type ProjectCategory,
} from '../data/content'
import { EASE } from '../lib/motion'
import { prefersReducedMotion } from '../lib/scroll'
import ProjectVisual from './ProjectVisuals'
import SectionHead from './SectionHead'

function StackChips({ stack }: { stack: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
      {stack.map((item) => (
        <li
          key={item}
          className="inline-flex min-h-[32px] items-center rounded-full border border-bone/22 px-3 text-[0.78rem] font-semibold text-bone/75"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/** Featured RAG panel — the page's one scroll moment: a pulse travels the
 *  pipeline as it scrolls through view (GSAP scrub). Rests fully lit under
 *  reduced motion. */
function FeaturedProject() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const lineRef = useRef<HTMLDivElement | null>(null)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const project = featuredProject

  useEffect(() => {
    const root = sectionRef.current
    const line = lineRef.current
    if (!root || prefersReducedMotion()) return
    let cleanup: (() => void) | undefined
    let cancelled = false

    ;(async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      gsap.set(line, { scaleX: 0 })
      const tween = gsap.to(line, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top 72%',
          end: 'bottom 55%',
          scrub: 0.6,
          onUpdate: (self) => {
            const active = Math.min(
              ragPipeline.length - 1,
              Math.floor(self.progress * ragPipeline.length),
            )
            stepRefs.current.forEach((el, i) => {
              el?.classList.toggle('is-active', i <= active)
            })
          },
        },
      })
      cleanup = () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })()

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <article
      ref={sectionRef}
      className="rounded-md border border-bone/16 bg-pine p-6 md:p-10"
      aria-labelledby="featured-project-title"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="font-mono text-[0.72rem] font-medium tracking-wide text-signal uppercase">
          Featured — AI Engineering
        </p>
        <p className="text-[0.88rem] text-bone/60 italic">{project.tagline}</p>
      </div>

      <h3
        id="featured-project-title"
        className="pt-4 font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.02] font-medium"
      >
        {project.name}
      </h3>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h4 className="pb-2.5 text-[0.8rem] font-bold tracking-wide text-bone/70 uppercase">
            The problem
          </h4>
          <p className="leading-[1.7] text-bone/75">{project.problem}</p>
          <h4 className="pt-7 pb-2.5 text-[0.8rem] font-bold tracking-wide text-bone/70 uppercase">
            The build
          </h4>
          <p className="leading-[1.7] text-bone/75">{project.built}</p>
          <div className="pt-7">
            <StackChips stack={project.stack} />
          </div>
          {project.note && (
            <p className="mt-6 border-t border-dashed border-bone/20 pt-4 text-[0.82rem] text-bone/70">
              {project.note}
            </p>
          )}
        </div>

        <div className="lg:col-span-7">
          <h4 className="pb-3 text-[0.8rem] font-bold tracking-wide text-bone/70 uppercase">
            How it works
          </h4>
          <div className="relative">
            <div
              className="absolute top-[22px] right-[8%] left-[8%] hidden h-px bg-bone/15 md:block"
              aria-hidden="true"
            >
              <div ref={lineRef} className="h-full origin-left bg-signal" />
            </div>
            <ol className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-5 md:gap-2">
              {ragPipeline.map((step, i) => (
                <li
                  key={step.label}
                  ref={(el) => {
                    stepRefs.current[i] = el
                  }}
                  className="rag-step rounded-md border border-bone/14 bg-spruce p-3.5 transition-colors duration-300 [&.is-active]:border-signal/70"
                >
                  <span className="font-mono text-[0.68rem] text-signal">0{i + 1}</span>
                  <span className="block pt-1 text-[0.9rem] leading-tight font-bold">
                    {step.label}
                  </span>
                  <span className="block pt-1 text-[0.78rem] leading-snug text-bone/60">
                    {step.detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <h4 className="pt-8 pb-3 text-[0.8rem] font-bold tracking-wide text-bone/70 uppercase">
            Approach
          </h4>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {project.approach.map((step, i) => (
              <li key={step} className="relative pl-6 text-[0.9rem] leading-[1.6] text-bone/70">
                <span className="absolute top-[0.35em] left-0 font-mono text-[0.68rem] text-signal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const live = project.links[0]
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-bone/16 bg-pine transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-[2px] hover:border-bone/35"
    >
      <div className="h-64 shrink-0 overflow-hidden border-b border-bone/12">
        <ProjectVisual project={project} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[0.68rem] tracking-wide text-signal uppercase">
          {project.categoryLabel}
        </p>
        <h3 className="pt-2 font-display text-[1.55rem] leading-tight font-medium">
          {project.name}
        </h3>
        <p className="pt-1 text-[0.92rem] text-bone/65 italic">{project.tagline}</p>
        <p className="pt-3 text-[0.93rem] leading-[1.65] text-bone/75">{project.built}</p>

        <div className="pt-4">
          <StackChips stack={project.stack} />
        </div>

        <div className="mt-auto pt-5">
          {live ? (
            <>
              <a
                href={live.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-bone/35 px-4 text-[0.85rem] font-bold transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-spruce"
              >
                {live.label}
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>
              {live.note && <p className="pt-2.5 text-[0.78rem] text-bone/70">{live.note}</p>}
            </>
          ) : (
            project.note && <p className="text-[0.78rem] leading-relaxed text-bone/70">{project.note}</p>
          )}
        </div>
      </div>
    </motion.article>
  )
}

type Filter = 'all' | ProjectCategory

export default function Work() {
  const [filter, setFilter] = useState<Filter>('all')
  const visible =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="pt-[clamp(72px,9vw,130px)] pb-[clamp(72px,9vw,130px)]">
      <SectionHead
        index="01"
        title={
          <>
            Selected <em className="font-light text-signal italic">work</em>
          </>
        }
        lede="Six projects — AI systems, real-time apps and freelance sites"
      />

      <div className="mx-auto w-full max-w-[1560px] px-gutter pt-10 md:pt-12">
        <FeaturedProject />

        <div className="flex flex-wrap items-center justify-between gap-4 pt-12 pb-6">
          <h3 className="font-display text-[1.6rem] font-medium">
            More work <span className="text-bone/45">(05)</span>
          </h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categoryFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id as Filter)}
                className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-[0.85rem] font-bold transition-colors duration-300 ${
                  filter === f.id
                    ? 'bg-signal text-spruce'
                    : 'border border-bone/30 text-bone/75 hover:border-bone hover:text-bone'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="flex items-center gap-2 pt-8 text-[0.85rem] text-bone/70">
          Six projects shown — from a 26-repository GitHub snapshot (Oct 2026) of learning builds.
          <ArrowRight size={14} className="text-signal" aria-hidden="true" />
        </p>
      </div>
    </section>
  )
}
