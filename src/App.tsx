import { MotionConfig } from 'framer-motion'
import About from './components/About'
import Capabilities from './components/Capabilities'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import SiteHeader from './components/SiteHeader'
import Ticker from './components/Ticker'
import Work from './components/Work'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Capabilities />
        <Work />
        <Experience />
        <div className="bg-ink text-paper">
          <Contact />
          <Footer />
        </div>
      </main>
    </MotionConfig>
  )
}
