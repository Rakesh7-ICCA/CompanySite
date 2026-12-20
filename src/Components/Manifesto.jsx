import { useEffect, useRef } from 'react'
import { useLenis } from 'lenis/react'
import SplitWords from './SplitWords'
import { useSectionReveal } from '../hooks/useSectionReveal'

const Manifesto = () => {
  const sectionRef = useRef(null)
  const surfaceRef = useRef(null)

  useSectionReveal(sectionRef, '[data-manifesto-reveal]', { y: 30, stagger: 0.05 })

  const updateExpansion = () => {
    const el = sectionRef.current
    const surface = surfaceRef.current
    if (!el || !surface) return

    const isSmall = window.innerWidth < 640
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight || 900
    // Progress goes 0 -> 1 as top travels from 95% of viewport to 30%
    const raw = (vh * 0.95 - rect.top) / (vh * 0.65)
    const p = Math.max(0, Math.min(1, raw))
    const scale = isSmall ? 0.98 + p * 0.02 : 0.94 + p * 0.06
    const insetX = isSmall ? 0 : (1 - p) * 3.5
    surface.style.transform = `scale(${scale.toFixed(4)})`
    surface.style.clipPath = `inset(0% ${insetX.toFixed(2)}% 0% ${insetX.toFixed(2)}%)`
  }

  useLenis(() => {
    updateExpansion()
  })

  useEffect(() => {
    updateExpansion()
    window.addEventListener('scroll', updateExpansion, { passive: true })
    window.addEventListener('resize', updateExpansion, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateExpansion)
      window.removeEventListener('resize', updateExpansion)
    }
  }, [])

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative w-full bg-white py-4 sm:py-8 px-3 sm:px-6 lg:px-10"
    >
      <div
        ref={surfaceRef}
        className="mx-auto max-w-[1380px] bg-[#111111] text-white px-5 py-14 sm:px-12 sm:py-28 lg:px-20 lg:py-36 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16">
          <div className="lg:col-span-3" data-manifesto-reveal>
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#DB1A1A]">
              Philosophy
            </p>
          </div>

          <div className="lg:col-span-9 space-y-8 sm:space-y-16">
            <h2 className="font-display text-[1.85rem] sm:text-5xl lg:text-[4rem] font-medium tracking-[-0.035em] leading-[1.1] sm:leading-[1.06] max-w-4xl">
              <SplitWords
                text="Technology should do more than exist."
                wordClassName="text-white"
              />{' '}
              <SplitWords
                text="It should make things better."
                wordClassName="text-[#DB1A1A]"
              />
            </h2>

            <div className="border-t border-white/15 pt-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
              <p
                data-manifesto-reveal
                className="text-base sm:text-lg leading-[1.65] text-white/80"
              >
                We believe great digital experiences begin with understanding the problem,
                questioning conventional approaches, and finding better ways to build.
              </p>
              <p
                data-manifesto-reveal
                className="text-base sm:text-lg leading-[1.65] text-white/60"
              >
                For us, design is not decoration. Technology is not just functionality. They work
                together to create solutions that are meaningful, useful, and built to last.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Manifesto
