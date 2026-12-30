import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { EASE } from '../lib/motion'

export default function SectionHead({
  index,
  title,
  lede,
  word,
}: {
  index: string
  title: ReactNode
  lede?: string
  word?: string
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const wordX = useTransform(scrollYProgress, [0, 1], ['3%', '-6%'])

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[1560px] px-gutter">
      {word && (
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { x: wordX }}
          className="text-stroke pointer-events-none absolute -top-4 right-0 font-display text-[clamp(4rem,11vw,10rem)] leading-none font-bold tracking-tight uppercase select-none"
        >
          {word}
        </motion.span>
      )}
      <motion.div
        className="relative"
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
