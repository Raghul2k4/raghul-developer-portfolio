import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { GithubIcon } from './icons'
import { useEffect, useState } from 'react'
import { navItems, profile } from '../data/content'
import { EASE } from '../lib/motion'
import { scrollToId, scrollToTop } from '../lib/scroll'

function useISTTime() {
  const [time, setTime] = useState('--:--')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const time = useISTTime()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    navItems.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // Let the menu close before scrolling under Lenis.
    window.setTimeout(() => scrollToId(id), open ? 60 : 0)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[300] border-b border-bone/10 bg-spruce/92 backdrop-blur-sm">
        <div className="mx-auto flex h-[68px] w-full max-w-[1560px] items-center justify-between gap-5 px-gutter">
          <button
            type="button"
            onClick={() => scrollToTop()}
            aria-label="Rakul R — back to top"
            className="inline-flex min-h-[44px] items-center font-display text-[1.35rem] font-semibold tracking-tight"
          >
            Rakul&nbsp;R<span className="text-signal">.</span>
          </button>

          <div className="flex items-center gap-5 md:gap-7">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={active === item.id ? 'true' : undefined}
                      className={`draw-link inline-flex min-h-[44px] items-center text-[0.9rem] font-semibold transition-colors ${
                        active === item.id ? 'text-signal' : 'text-bone/75 hover:text-bone'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <span className="hidden font-mono text-[0.7rem] tracking-wide text-bone/70 uppercase xl:inline">
              IST {time}
            </span>

            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Rakul R on GitHub"
                className="hidden h-11 w-11 items-center justify-center rounded-full border border-bone/25 text-bone/80 transition-colors duration-300 hover:border-signal hover:text-signal sm:inline-flex"
              >
                <GithubIcon size={18} />
              </a>
            )}

            <a
              href={`mailto:${profile.email}`}
              className="hidden min-h-[44px] items-center gap-1.5 rounded-full bg-signal px-5 text-[0.85rem] font-bold text-spruce transition-transform duration-300 ease-out-expo hover:-translate-y-0.5 sm:inline-flex"
            >
              Let&rsquo;s talk
              <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/25 lg:hidden"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <motion.div
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-signal"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[250] flex flex-col bg-spruce px-gutter pt-[100px] pb-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Mobile menu">
              <ul>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.55, ease: EASE }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      className="flex min-h-[44px] items-baseline gap-4 border-b border-bone/12 py-4 font-display text-[clamp(2rem,9vw,3rem)] leading-none font-medium"
                    >
                      <span className="font-mono text-xs text-signal">0{i + 1}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-auto flex flex-col gap-1 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center font-mono text-[0.82rem] break-all text-bone/70"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="inline-flex min-h-[44px] items-center font-mono text-[0.82rem] text-bone/70"
              >
                {profile.phoneDisplay}
              </a>
              <span className="font-mono text-[0.82rem] text-bone/70">IST {time}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
