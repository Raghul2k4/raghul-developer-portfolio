import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '../data/content'
import { EASE } from '../lib/motion'
import SectionHead from './SectionHead'

export default function Skills() {
  const reduce = useReducedMotion()

  return (
    <section id="capabilities" className="pb-[clamp(72px,9vw,130px)]">
      <SectionHead
        index="03"
        title={
          <>
            What I work <em className="font-light text-signal italic">with</em>
          </>
        }
        lede="Four groups, no proficiency scores — just what the projects use"
      />

      <div className="mx-auto w-full max-w-[1560px] px-gutter pt-10 md:pt-12">
        <ul className="border-t border-bone/15">
          {skillGroups.map((group, i) => (
            <motion.li
              key={group.id}
              className="group grid gap-4 border-b border-bone/15 py-8 transition-[padding] duration-300 ease-out-expo hover:pl-2 md:grid-cols-12 md:items-baseline md:gap-8"
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px -8% 0px' }}
              transition={{ duration: 0.65, delay: i * 0.05, ease: EASE }}
            >
              <div className="md:col-span-4">
                <p className="font-mono text-[0.72rem] text-signal">0{i + 1}</p>
                <h3 className="pt-1.5 font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-medium">
                  {group.title}
                </h3>
                <p className="pt-1.5 max-w-[36ch] text-[0.9rem] text-bone/60">{group.description}</p>
              </div>
              <ul className="flex flex-wrap gap-2 md:col-span-8" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex min-h-[36px] items-center rounded-full border border-bone/22 px-3.5 text-[0.84rem] font-semibold text-bone/80 transition-colors duration-300 hover:border-signal hover:text-signal"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
