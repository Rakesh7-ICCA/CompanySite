import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import BrandMark from './BrandMark'

const Preloader = () => {
  const rootRef = useRef(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      })

      tl.fromTo(
        '.preloader-mark',
        { opacity: 0, scale: 0.9, y: 8 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      )
        .to('.preloader-mark', {
          opacity: 0,
          y: -10,
          duration: 0.25,
          ease: 'power2.in',
          delay: 0.1,
        })
        .to('.preloader-curtain', {
          yPercent: -100,
          duration: 0.55,
          ease: 'power4.inOut',
        })
    }, rootRef)

    // Hard safety timeout so Preloader can never stay covering the screen
    const fallback = setTimeout(() => setDone(true), 1800)

    return () => {
      clearTimeout(fallback)
      ctx.revert()
    }
  }, [])

  if (done) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="preloader-curtain h-full w-full bg-[#111111] flex items-center justify-center">
        <div className="preloader-mark">
          <BrandMark variant="light" className="h-12 w-auto" />
        </div>
      </div>
    </div>
  )
}

export default Preloader
