import Header     from './components/Header'
import Hero       from './components/Hero'
import AudienceRouter from './components/AudienceRouter'
import Problem    from './components/Problem'
import Solution   from './components/Solution'
import Benefits   from './components/Benefits'
import Science    from './components/Science'
import Evidence   from './components/Evidence'
import ForVets    from './components/ForVets'
import ForOwners  from './components/ForOwners'
import ForPharma  from './components/ForPharma'
import Team       from './components/Team'
import News       from './components/News'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-primary"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <AudienceRouter />
        <Problem />
        <Solution />
        <Benefits />
        <Science />
        <Evidence />
        <ForVets />
        <ForOwners />
        <ForPharma />
        <Team />
        <News />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
