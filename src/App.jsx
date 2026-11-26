import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ReactLenis } from 'lenis/react'
import Hero from './Components/Hero'
import Navbar from './Components/Navbar'
import HeroLoad from './Components/Hero/HeroLoad'
import gsap from 'gsap'

const App = () => {

  const lenisOptions = {
    duration: 1,
    lerp: 0,         // Smoothness intensity (lower = smoother)
    smoothTouch: true, // Turn off on mobile if you prefer native touch momentum
    syncTouch: false,
  }

  const tl = gsap.timeline();
  return (

    <ReactLenis root options={lenisOptions}>
      <HeroLoad timeLine={tl} />
      <BrowserRouter >
        {/* <Navbar /> */}
        <Routes>
          <Route path='/' element={<Hero timeLine={tl}/>} />

        </Routes>

      </BrowserRouter>
    </ReactLenis>
  )
}

export default App