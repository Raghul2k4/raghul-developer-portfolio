import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/scroll'

/**
 * Custom cursor for fine pointers only: a signal dot rides the pointer and
 * a lagging ring expands over links/buttons. Native cursor is hidden via the
 * `has-custom-cursor` class (except in text fields, where the I-beam stays
 * and this follower hides). Never mounts on touch devices or reduced motion.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    document.documentElement.classList.add('has-custom-cursor')
    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let scale = 1
    let targetScale = 1
    let visible = false
    let raf = 0

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      visible = true
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const inField = !!t.closest('input, textarea, select')
      const interactive = !!t.closest('a, button, [data-hover]')
      targetScale = interactive ? 1.9 : 1
      const show = visible && !inField
      dot.style.opacity = show ? '1' : '0'
      ring.style.opacity = show ? '1' : '0'
    }
    const onLeave = () => {
      visible = false
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      scale += (targetScale - scale) * 0.18
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${scale})`
    }
    raf = requestAnimationFrame(loop)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[450] h-2 w-2 rounded-full bg-signal opacity-0"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[450] h-9 w-9 rounded-full border border-bone/50 opacity-0 transition-[border-color] duration-200"
      />
    </>
  )
}
