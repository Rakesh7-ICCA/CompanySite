import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLenis } from 'lenis/react'
import SplitWords from './SplitWords'
import { useSectionReveal } from '../hooks/useSectionReveal'

const introSentence =
  'We turn ideas into meaningful digital experiences. From websites to custom-built software, we create with purpose. We simplify complex processes through thoughtful technology. Every solution is designed to move your business forward.'

const capabilities = [
  {
    num: '01',
    title: 'Digital Experiences',
    items: [
      'Website Design & Development',
      'User Experience & Interface Design',
      'Responsive Web Experiences',
      'Interactive Digital Platforms',
    ],
  },
  {
    num: '02',
    title: 'Software & Products',
    items: [
      'Custom Software Development',
      'SaaS Product Development',
      'Web Applications',
      'API Development & Integration',
    ],
  },
  {
    num: '03',
    title: 'Business Systems',
    items: [
      'Workflow Automation',
      'Business Process Optimization',
      'Custom Management Systems',
      'Digital Transformation',
    ],
  },
  {
    num: '04',
    title: 'Intelligent Systems',
    items: [
      'AI-powered Applications',
      'Intelligent Automation',
      'Data-driven Solutions',
      'System Integrations',
    ],
  },
]

const Capabilities = () => {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const rowRefs = useRef([])
  const stickyNumRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useSectionReveal(sectionRef, '[data-cap-reveal]', { y: 28, stagger: 0.08 })

  useEffect(() => {
    if (!stickyNumRef.current) return
    gsap.fromTo(
      stickyNumRef.current,
      { y: 16, opacity: 0.35 },
      { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out', clearProps: 'transform,opacity' }
    )
  }, [activeIdx])

  const updateScrollEffects = () => {
    const vh = window.innerHeight || 900

    // Word-by-word highlight fill
    const intro = introRef.current
    if (intro) {
      const rect = intro.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (vh * 0.9 - rect.top) / (vh * 0.55)))
      const spans = intro.querySelectorAll('.cap-word')
      const total = spans.length
      spans.forEach((span, i) => {
        const threshold = i / Math.max(1, total)
        const lit = progress >= threshold
        span.style.opacity = lit ? '1' : '0.28'
      })
    }

    // Sync active sticky index with row nearest viewport center
    let closestIdx = 0
    let minDist = Infinity
    rowRefs.current.forEach((row, idx) => {
      if (!row) return
      const r = row.getBoundingClientRect()
      const center = r.top + r.height / 2
      const dist = Math.abs(center - vh * 0.5)
      if (dist < minDist) {
        minDist = dist
        closestIdx = idx
      }
    })
    setActiveIdx((prev) => (prev === closestIdx ? prev : closestIdx))
  }

  useLenis(() => {
    updateScrollEffects()
  })

  useEffect(() => {
    const raf = requestAnimationFrame(updateScrollEffects)
    window.addEventListener('scroll', updateScrollEffects, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', updateScrollEffects)
    }
  }, [])

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative w-full bg-white border-t border-[#111111]/10 py-16 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
        {/* Top Word-by-word Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 pb-12 sm:pb-28 border-b border-[#111111]/10">
          <div className="lg:col-span-4" data-cap-reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-none text-[#111111]">
              <SplitWords text="Our Capabilities." highlight={{ 'Capabilities.': 'text-red-600' }} />
            </h2>
          </div>

          <div ref={introRef} className="lg:col-span-8">
            <p className="font-display text-xl sm:text-3xl lg:text-[2.35rem] font-normal leading-[1.35] sm:leading-[1.3] tracking-[-0.025em] text-[#111111]">
              {introSentence.split(' ').map((word, i) => (
                <span
                  key={i}
                  className="cap-word inline-block mr-[0.26em] transition-opacity duration-200"
                  style={{ opacity: 0.28 }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Sticky Index + Clean Typographic Capability Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 sm:pt-14">
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-28 space-y-3">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#6E6E73]">
                Discipline
              </p>
              <div ref={stickyNumRef}>
                <div className="font-display text-[7.5rem] font-semibold tracking-[-0.05em] leading-none text-[#DB1A1A]">
                  {capabilities[activeIdx].num}
                </div>
                <p className="mt-2 text-base font-medium text-[#111111]">
                  {capabilities[activeIdx].title}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#111111]/10 border-b border-[#111111]/10">
            {capabilities.map((cap, idx) => {
              const isActive = activeIdx === idx
              return (
                <div
                  key={cap.num}
                  ref={(el) => {
                    rowRefs.current[idx] = el
                  }}
                  data-cap-reveal
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`group py-8 sm:py-12 cursor-pointer transition-colors duration-300 ${
                    isActive ? 'lg:bg-transparent' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-3.5 sm:gap-5">
                      <span
                        className={`text-sm font-medium shrink-0 transition-colors duration-300 ${
                          isActive ? 'text-[#DB1A1A]' : 'text-[#6E6E73]'
                        }`}
                      >
                        {cap.num}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-[#111111] group-hover:text-[#DB1A1A] transition-colors duration-300">
                        {cap.title}
                      </h3>
                    </div>
                    <span
                      className={`h-[1.5px] shrink-0 transition-all duration-300 ${
                        isActive ? 'w-8 sm:w-10 bg-[#DB1A1A]' : 'w-4 bg-[#111111]/20'
                      }`}
                    />
                  </div>

                  <ul className="mt-4 sm:mt-6 pl-0 sm:pl-9 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 sm:gap-y-2.5 text-sm sm:text-base text-[#52525B]">
                    {cap.items.map((item) => (
                      <li
                        key={item}
                        className="leading-relaxed transition-transform duration-300 group-hover:translate-x-1"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Capabilities
