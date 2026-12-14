import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Work from './components/Work'
import { initSmoothScroll } from './lib/scroll'

export default function App() {
  useEffect(() => {
    const cleanup = initSmoothScroll()
    return () => cleanup?.()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-spruce text-bone">
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />

        <main id="main">
          <Hero />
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
