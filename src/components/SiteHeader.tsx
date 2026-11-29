import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navItems, profile } from '../data/profile'
import { EASE } from '../lib/motion'
import Asterisk from './Asterisk'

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

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const time = useISTTime()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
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

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[300] h-[66px] border-b border-ink/15 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-full w-full max-w-[1680px] items-center justify-between gap-5 px-gutter">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[1.02rem] font-extrabold tracking-tight whitespace-nowrap uppercase"
          >
            <span className="font-expanded">Rakul R</span>
            <Asterisk className="w-3.5 animate-spin-slow text-accent" />
          </a>

          <div className="flex items-center gap-6">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6">
                {navItems.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`font-mono text-[0.68rem] uppercase tracking-[0.1em] transition-colors ${
                        active === item.id ? 'text-ink' : 'text-ink/55 hover:text-ink'
                      }`}
                    >
                      <span className="mr-1 text-accent">0{i + 1}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <span className="hidden font-mono text-[0.68rem] tracking-[0.1em] text-ink/45 uppercase xl:inline">
              IST {time}
            </span>

            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full border border-ink px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
            >
              <i className="h-[7px] w-[7px] animate-blink rounded-full bg-accent" />
              Let's talk
            </a>

            <button
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-ink/20 lg:hidden"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="block h-[1.5px] w-[18px] bg-ink transition-transform duration-300 ease-expo" />
              <span className="block h-[1.5px] w-[18px] bg-ink transition-transform duration-300 ease-expo" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[250] flex flex-col bg-ink px-gutter pt-[96px] pb-8 text-paper lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Mobile">
              <ul>
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ y: 36, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: EASE }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 border-b border-paper/20 py-4 font-expanded text-[clamp(2rem,9vw,3.2rem)] leading-none font-extrabold uppercase"
                    >
                      <span className="font-mono text-xs font-normal text-accent">0{i + 1}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-auto flex flex-col gap-2 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[0.8rem] tracking-[0.06em] text-paper/60"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="font-mono text-[0.8rem] tracking-[0.06em] text-paper/60"
              >
                {profile.phone}
              </a>
              <span className="font-mono text-[0.8rem] tracking-[0.06em] text-paper/60">
                IST {time}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
