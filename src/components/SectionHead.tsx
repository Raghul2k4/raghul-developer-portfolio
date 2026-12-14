import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE } from '../lib/motion'

export default function SectionHead({
  index,
  title,
  lede,
}: {
  index: string
  title: ReactNode
  lede?: string
}) {
  const reduce = useReducedMotion()
  return (
    <div className="mx-auto w-full max-w-[1560px] px-gutter">
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <div className="flex items-baseline justify-between gap-4 border-t border-bone/15 pt-6">
          <span className="font-mono text-[0.72rem] text-signal">({index})</span>
          {lede && <span className="text-right text-[0.85rem] text-bone/70">{lede}</span>}
        </div>
        <h2 className="pt-5 font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] font-medium tracking-[-0.01em]">
          {title}
        </h2>
      </motion.div>
    </div>
  )
}
