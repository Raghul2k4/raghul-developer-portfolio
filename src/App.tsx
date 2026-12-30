import { MotionConfig } from 'framer-motion'
import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Cursor from './components/Cursor'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Preloader from './components/Preloader'
import Skills from './components/Skills'
import Work from './components/Work'
import { initSmoothScroll } from './lib/scroll'

const MARQUEE_ITEMS = [
  'Multi-agent systems',
  'RAG chatbots',
  'FastAPI backends',
  'Flutter apps',
  'SaaS platforms',
  'Real-time messaging',
  'Supabase',
  'TypeScript',
] as const

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const cleanup = initSmoothScroll()
    return () => cleanup?.()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-spruce text-bone">
        <Preloader onComplete={() => setReady(true)} />
        <Cursor />
        <div className="grain-overlay" aria-hidden="true" />
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />

        <main id="main">
          <Hero ready={ready} />
          <Marquee items={MARQUEE_ITEMS} />
          <Work />
          <About />
          <Skills />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
