import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { skillGroups } from '../data/content'
import { EASE } from '../lib/motion'
import SectionHead from './SectionHead'

/** Interactive capability accordion: one group open at a time, chips stagger in. */
export default function Skills() {
  const reduce = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(skillGroups[0].id)

  return (
    <section id="capabilities" className="pb-[clamp(72px,9vw,130px)]">
      <SectionHead
        index="03"
        title={
          <>
            What I work <em className="font-light text-signal italic">with</em>
          </>
        }
        word="Stack"
        lede="Five groups, no proficiency scores — just what the projects use"
      />

      <div className="mx-auto w-full max-w-[1560px] px-gutter pt-10 md:pt-12">
        <ul className="border-t border-bone/15">
          {skillGroups.map((group, i) => {
            const open = openId === group.id
            return (
              <motion.li
                key={group.id}
                className="border-b border-bone/15"
                initial={reduce ? undefined : { opacity: 0, y: 16 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
                transition={{ duration: 0.65, delay: i * 0.05, ease: EASE }}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`skill-panel-${group.id}`}
                  id={`skill-button-${group.id}`}
                  onClick={() => setOpenId(open ? null : group.id)}
                  className="group grid w-full min-h-[44px] grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-12 md:gap-8"
                >
                  <span className="font-mono text-[0.72rem] text-signal">0{i + 1}</span>
                  <span className="md:col-span-7">
                    <span
                      className={`block font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-medium transition-colors duration-300 group-hover:text-signal ${
                        open ? 'text-signal' : ''
                      }`}
                    >
                      {group.title}
                    </span>
                    <span className="block max-w-[52ch] pt-1 text-[0.9rem] text-bone/60">
                      {group.description}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 md:col-span-4 md:justify-end">
                    <span className="hidden font-mono text-[0.7rem] tracking-wide text-bone/55 uppercase sm:inline">
                      {group.skills.length} skills
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border transition-[transform,border-color,background-color,color] duration-300 ${
                        open
                          ? 'rotate-45 border-signal bg-signal text-spruce'
                          : 'border-bone/30 text-bone/75 group-hover:border-bone group-hover:text-bone'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus size={17} strokeWidth={2.4} />
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`skill-panel-${group.id}`}
                      role="region"
                      aria-labelledby={`skill-button-${group.id}`}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <ul
                        className="flex flex-wrap gap-2 pb-7 md:pl-[calc(8.333%+2rem)]"
                        aria-label={`${group.title} skills`}
                      >
                        {group.skills.map((skill, j) => (
                          <motion.li
                            key={skill}
                            initial={reduce ? undefined : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: reduce ? 0 : j * 0.04, ease: EASE }}
                            className="inline-flex min-h-[36px] items-center rounded-full border border-bone/22 px-3.5 text-[0.84rem] font-semibold text-bone/80 transition-colors duration-300 hover:border-signal hover:text-signal"
                          >
                            {skill}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
