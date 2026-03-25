import { useState, useEffect } from 'react'
import './App.css'
import IntroAnimation from './components/IntroAnimation'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Artist from './components/Artist'
import Experience from './components/Experience'
import Clients from './components/Clients'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introComplete, setIntroComplete] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem('introSeen')
    if (seen) { setShowIntro(false); setIntroComplete(true) }
  }, [])

  const handleIntroComplete = () => {
    sessionStorage.setItem('introSeen', 'true')
    setShowIntro(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
    setTimeout(() => setIntroComplete(true), 500)
  }

  return (
    <>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      {introComplete && (
        <>
          <ScrollToTop />
          <Navbar />
          <main>
            <Hero />
            <Services />
            <Pricing />
            <Artist />
            <Experience />
            <Clients />
            <Gallery />
            <Contact />
          </main>
          <Footer />
          <FloatingWhatsApp />
        </>
      )}
    </>
  )
}

export default App
