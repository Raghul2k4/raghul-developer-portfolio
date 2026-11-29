import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, lineMask, viewportOnce } from '../lib/motion'

export default function MaskLine({
  children,
  delay = 0,
  className,
  onView = true,
}: {
  children: ReactNode
  delay?: number
  className?: string
  onView?: boolean
}) {
  const reduce = useReducedMotion()

  return (
    <span className={`mask${className ? ` ${className}` : ''}`}>
      <motion.span
        className="inline-block will-change-transform"
        variants={lineMask}
        initial={reduce ? 'visible' : 'hidden'}
        {...(onView ? { whileInView: 'visible', viewport: viewportOnce } : { animate: 'visible' })}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}
