import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLenis } from 'lenis/react'
import SplitWords from './SplitWords'

const Hero = ({ onOpenInquiry }) => {
  const heroRef = useRef(null)
  const orbitRef = useRef(null)
  const lenis = useLenis(({ scroll }) => {
    if (orbitRef.current) {
      const y = Math.min(160, Math.max(0, scroll * 0.16))
      orbitRef.current.style.transform = `translate3d(0, ${y}px, 0)`
    }
  })

  useEffect(() => {
    const root = heroRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      // Continuous orbital motion
      gsap.to('.hero-orbit-ring-slow', {
        rotation: 360,
        transformOrigin: '340px 280px',
        duration: 46,
        repeat: -1,
        ease: 'none',
      })

      gsap.to('.hero-orbit-ring-rev', {
        rotation: -360,
        transformOrigin: '340px 280px',
        duration: 34,
        repeat: -1,
        ease: 'none',
      })

      const tl = gsap.timeline({ delay: 0.52, defaults: { ease: 'power4.out' } })

      tl.fromTo(
        '.hero-kicker',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' }
      )
        .fromTo(
          '.hero-word',
          { yPercent: 115 },
          { yPercent: 0, duration: 0.9, stagger: 0.055, clearProps: 'transform' },
          '-=0.35'
        )
        .fromTo(
          '.hero-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power3.inOut', clearProps: 'transform' },
          '-=0.55'
        )
        .fromTo(
          '.hero-fade',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.09, clearProps: 'transform,opacity' },
          '-=0.55'
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const scrollToWork = () => {
    if (lenis) {
      lenis.scrollTo('#work', { offset: -64, duration: 1.15 })
    } else {
      document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-white pt-24 pb-10 sm:pt-40 sm:pb-20 flex flex-col justify-between"
    >
      {/* Subtle sculptural orbital artwork on the right (referencing Abstract_Right.svg) */}
      <div
        ref={orbitRef}
        className="pointer-events-none absolute -right-24 sm:-right-20 top-16 sm:top-8 w-[300px] sm:w-[580px] lg:w-[680px] opacity-40 sm:opacity-90 select-none will-change-transform"
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 600" fill="none" className="w-full h-auto">
          <g className="hero-orbit-ring-slow">
            <circle cx="340" cy="280" r="235" stroke="url(#heroOrb1)" strokeWidth="1.35" />
            <circle cx="105" cy="280" r="5.5" fill="#DB1A1A" />
          </g>
          <g className="hero-orbit-ring-rev">
            <circle cx="340" cy="280" r="172" stroke="url(#heroOrb2)" strokeWidth="1.35" />
            <circle cx="218" cy="158" r="4.5" fill="#DB1A1A" />
          </g>
          <circle cx="340" cy="280" r="108" stroke="rgba(17,17,17,0.09)" strokeWidth="1" />
          <circle cx="232" cy="396" r="4" fill="#111111" fillOpacity="0.28" />
          <defs>
            <linearGradient
              id="heroOrb1"
              x1="105"
              y1="120"
              x2="520"
              y2="460"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#DB1A1A" stopOpacity="0.5" />
              <stop offset="1" stopColor="#111111" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient
              id="heroOrb2"
              x1="170"
              y1="420"
              x2="490"
              y2="140"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#DB1A1A" stopOpacity="0.65" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Headline */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14 my-auto pt-4 pb-8 sm:pb-12">
        <p className="hero-kicker text-xs sm:text-sm font-medium tracking-[0.02em] text-[#6E6E73] mb-4 sm:mb-8">
          Interface Labs — Independent Digital Studio
        </p>

        <h1 className="font-display max-w-[18ch] text-[clamp(2.25rem,7.3vw,7rem)] font-semibold tracking-[-0.042em] leading-[1.02] sm:leading-[0.98] text-[#111111]">
          <SplitWords
            text="We turn complex ideas into digital reality."
            wordClassName="hero-word"
            highlight={{ digital: 'text-[#DB1A1A]' }}
          />
        </h1>
      </div>

      {/* Asymmetric Lower Editorial Band */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="hero-rule h-[1px] w-full origin-left bg-[#111111]/12" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 pt-6 sm:pt-10 items-start">
          <div className="lg:col-span-5 hero-fade">
            <p className="text-xs sm:text-sm font-medium text-[#6E6E73] max-w-xs leading-relaxed">
              Strategy, design, engineering, and intelligent systems built for real-world impact.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <p className="hero-fade text-[15px] sm:text-xl font-normal leading-[1.55] text-[#111111]/85 max-w-2xl">
              We design, engineer, and build meaningful digital experiences, intelligent systems,
              and technology-driven solutions for businesses ready to move forward.
            </p>

            <div className="hero-fade flex flex-nowrap items-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full bg-[#DB1A1A] px-4 py-2.5 sm:px-6 sm:py-3.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#111111] transition-colors duration-300 cursor-pointer whitespace-nowrap shadow-[0_6px_20px_-6px_rgba(219,26,26,0.45)] hover:shadow-none"
              >
                <span>Explore Our Work</span>
                <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="group inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-full border border-[#111111]/18 bg-white px-4 py-2.5 sm:px-6 sm:py-3.5 text-[13px] sm:text-sm font-medium text-[#111111] hover:border-[#DB1A1A] hover:text-[#DB1A1A] transition-colors duration-300 cursor-pointer whitespace-nowrap"
              >
                <span>Start a Conversation</span>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
