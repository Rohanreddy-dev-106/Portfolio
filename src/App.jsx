import { useCallback, useState } from 'react'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import BootScreen from './components/BootScreen/BootScreen'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Education from './components/Education/Education'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function PortfolioShell() {
  const { t } = useLanguage()

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  const [booting, setBooting] = useState(true)
  const handleBootDone = useCallback(() => setBooting(false), [])

  return (
    <LanguageProvider>
      {booting && <BootScreen onDone={handleBootDone} />}
      <div
        inert={booting ? '' : undefined}
        aria-hidden={booting ? 'true' : undefined}
      >
        <PortfolioShell />
      </div>
    </LanguageProvider>
  )
}
