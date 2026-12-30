import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../lib/motion'
import { prefersReducedMotion } from '../lib/scroll'

/**
 * Short intro curtain: a 0→100 counter that slides away, then the hero's
 * entrance plays (App holds `ready` until this completes). Skipped entirely
 * under reduced motion, and hard-capped at ~1.15s so it never blocks reading.
 */
export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0)
  const [gone, setGone] = useState(false)
  const doneRef = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion()) {
      doneRef.current = true
      onComplete()
      setGone(true)
      return
    }
    document.body.style.overflow = 'hidden'
    const start = performance.now()
    const DURATION = 850
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION)
      // Ease-out so the counter rushes, then settles on 100.
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          if (doneRef.current) return
          doneRef.current = true
          onComplete()
          setGone(true)
          document.body.style.overflow = ''
        }, 160)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[400] flex flex-col justify-between bg-pine px-gutter py-8"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: EASE }}
          aria-hidden="true"
        >
          <div className="flex items-baseline justify-between">
            <p className="font-display text-[1.35rem] font-semibold">
              Rakul&nbsp;R<span className="text-signal">.</span>
            </p>
            <p className="font-mono text-[0.7rem] tracking-wide text-bone/60 uppercase">
              AI Developer — Nazareth, IN
            </p>
          </div>
          <div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-bone/15">
              <div
                className="h-full bg-signal transition-[width] duration-100 ease-linear"
                style={{ width: `${count}%` }}
              />
            </div>
            <p className="pt-3 text-right font-display text-[clamp(3.5rem,10vw,7rem)] leading-none font-medium text-bone">
              {count}
              <span className="text-signal">%</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
