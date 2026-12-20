import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ReactLenis } from 'lenis/react'
import Preloader from './Components/Preloader'
import ScrollProgress from './Components/ScrollProgress'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Manifesto from './Components/Manifesto'
import SelectedWork from './Components/SelectedWork'
import Capabilities from './Components/Capabilities'
import Audience from './Components/Audience'
import Approach from './Components/Approach'
import FinalCTA from './Components/FinalCTA'
import ProjectDrawer, { Footer } from './Components/ProjectDrawer'

const StudioPage = ({ onOpenInquiry }) => (
  <main className="relative">
    <Hero onOpenInquiry={onOpenInquiry} />
    <Manifesto />
    <SelectedWork />
    <Capabilities />
    <Audience />
    <Approach />
    <FinalCTA onOpenInquiry={onOpenInquiry} />
    <Footer />
  </main>
)

const App = () => {
  const [inquiryOpen, setInquiryOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setInquiryOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const lenisOptions = {
    duration: 1.15,
    lerp: 0.09,
    smoothWheel: true,
  }

  return (
    <ReactLenis root options={lenisOptions}>
      <Preloader />
      <ScrollProgress />

      <BrowserRouter>
        <Navbar onOpenInquiry={() => setInquiryOpen(true)} />
        <Routes>
          <Route
            path="*"
            element={<StudioPage onOpenInquiry={() => setInquiryOpen(true)} />}
          />
        </Routes>
        <ProjectDrawer open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      </BrowserRouter>
    </ReactLenis>
  )
}

export default App
