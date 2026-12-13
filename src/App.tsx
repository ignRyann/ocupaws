import { useEffect } from 'react'
import { initSmoothScroll } from './lib/smoothScroll'
import Header     from './components/Header'
import Hero       from './components/Hero'
import AudienceRouter from './components/AudienceRouter'
import ParticleField from './components/ParticleField'
import Problem    from './components/Problem'
import Solution   from './components/Solution'
import HealingSequence from './components/HealingSequence'
import Benefits   from './components/Benefits'
import Science    from './components/Science'
import AudienceSections from './components/AudienceSections'
import About      from './components/About'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-primary"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="overflow-x-clip">
        {/* Hero and audience picker share one black backdrop with a continuous particle layer */}
        <div className="relative bg-black">
          <ParticleField />
          <Hero />
          <AudienceRouter />
        </div>
        <Problem />
        <Solution />
        <HealingSequence />
        <Benefits />
        <AudienceSections />
        <Science />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
