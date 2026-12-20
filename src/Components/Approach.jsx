import { useEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import SplitWords from './SplitWords'
import { useSectionReveal } from '../hooks/useSectionReveal'

const stages = [
  {
    num: '01',
    title: 'Understand',
    description:
      'We start by understanding your business, challenges, goals, and the problem worth solving.',
  },
  {
    num: '02',
    title: 'Shape',
    description:
      'We transform insights into a clear strategy, thoughtful structure, and purposeful design.',
  },
  {
    num: '03',
    title: 'Build',
    description:
      'We bring ideas to life through engineering, technology, and careful execution.',
  },
  {
    num: '04',
    title: 'Improve',
    description:
      'We refine, optimize, and evolve solutions to create lasting value.',
  },
]

const Approach = () => {
  const sectionRef = useRef(null)
  const stepsRef = useRef(null)
  const railRef = useRef(null)
  const [activeStage, setActiveStage] = useState(0)

  useSectionReveal(sectionRef, '[data-approach-reveal]', { y: 30, stagger: 0.09 })

  const updateRail = () => {
    const stepsEl = stepsRef.current
    const railEl = railRef.current
    if (!stepsEl || !railEl) return

    const rect = stepsEl.getBoundingClientRect()
    const vh = window.innerHeight || 900
    const raw = (vh * 0.85 - rect.top) / (vh * 0.48)
    const p = Math.max(0, Math.min(1, raw))
    railEl.style.transform = `scaleX(${p.toFixed(4)})`
    const idx = Math.min(stages.length - 1, Math.floor(p * stages.length))
    setActiveStage((prev) => (prev === idx ? prev : idx))
  }

  useLenis(() => {
    updateRail()
  })

  useEffect(() => {
    updateRail()
    window.addEventListener('scroll', updateRail, { passive: true })
    return () => window.removeEventListener('scroll', updateRail)
  }, [])

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="relative w-full bg-white py-16 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end pb-10 sm:pb-24">
          <div className="lg:col-span-7" data-approach-reveal>
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#DB1A1A] mb-3 sm:mb-4">
              Our Approach
            </p>
            <h2 className="font-display text-[1.95rem] sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.06] sm:leading-[1.03] text-[#111111]">
              <SplitWords text="From first thought to something real." />
            </h2>
          </div>

          <div className="lg:col-span-5" data-approach-reveal>
            <p className="text-sm sm:text-base leading-relaxed text-[#52525B]">
              Less guesswork. More intention. Better outcomes.
            </p>
          </div>
        </div>

        {/* Continuous Scroll Progress Rail with Stage Nodes (matches lg:grid-cols-4) */}
        <div className="relative mb-12 hidden lg:block">
          <div className="h-[1px] w-full bg-[#111111]/12" />
          <div
            ref={railRef}
            className="absolute top-0 left-0 h-[1.5px] w-full origin-left bg-[#DB1A1A] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
          <div className="grid grid-cols-4 gap-10">
            {stages.map((stage, idx) => (
              <div key={stage.num} className="relative">
                <span
                  className={`absolute -top-[4.5px] left-0 h-2.5 w-2.5 rounded-full border transition-colors duration-300 ${
                    idx <= activeStage
                      ? 'bg-[#DB1A1A] border-[#DB1A1A] scale-110'
                      : 'bg-white border-[#111111]/25'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Open 4-Stage Editorial Progression */}
        <div
          ref={stepsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-10"
        >
          {stages.map((stage, idx) => {
            const isHighlighted = idx <= activeStage
            return (
              <div
                key={stage.num}
                data-approach-reveal
                onMouseEnter={() => setActiveStage(idx)}
                className={`group space-y-3.5 sm:space-y-5 border-t pt-5 lg:border-t-0 lg:pt-0 cursor-default transition-colors ${
                  isHighlighted ? 'border-[#DB1A1A]' : 'border-[#111111]/12'
                }`}
              >
                <div
                  className={`font-display text-4xl sm:text-6xl font-semibold tracking-[-0.04em] transition-colors duration-500 ${
                    isHighlighted ? 'text-[#DB1A1A]' : 'text-[#111111]/15'
                  }`}
                >
                  {stage.num}
                </div>

                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#111111] transition-transform duration-300 group-hover:translate-x-1.5">
                  {stage.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#52525B]">
                  {stage.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Approach
