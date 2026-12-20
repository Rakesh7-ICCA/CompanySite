import { useEffect, useRef, useState } from 'react'
import { useLenis } from 'lenis/react'
import gsap from 'gsap'
import SplitWords from './SplitWords'
import { useSectionReveal } from '../hooks/useSectionReveal'

const SelectedWork = () => {
  const sectionRef = useRef(null)

  // Parallax refs
  const iccaCardRef = useRef(null)
  const tharunCardRef = useRef(null)

  // ICCA animation refs
  const iccaVisualRef = useRef(null)
  const iccaRedRef = useRef(null)
  const iccaHoverCardRef = useRef(null)
  const iccaLineRef = useRef(null)

  // Tharun animation refs
  const tharunVisualRef = useRef(null)
  const tharunHoverCardRef = useRef(null)
  const tharunLineRef = useRef(null)
  const ringsRef = useRef(null)

  const [hovered, setHovered] = useState(null)

  // Section reveal animations
  useSectionReveal(
    sectionRef,
    '[data-work-reveal]',
    { y: 28, stagger: 0.08 }
  )

  useSectionReveal(
    sectionRef,
    '[data-work-frame]',
    { y: 36, duration: 1.0, clip: true }
  )

  // ICCA hover animation
  const animateICCA = (active) => {
    const duration = active ? 0.85 : 0.7

    gsap.to(iccaVisualRef.current, {
      scale: active ? 1.025 : 1,
      duration,
      ease: 'power3.out',
      overwrite: 'auto',
    })

    gsap.to(iccaRedRef.current, {
      x: active ? 12 : 0,
      scaleX: active ? 1.06 : 1,
      duration: 1,
      ease: 'power3.out',
      overwrite: 'auto',
    })

    gsap.to(iccaHoverCardRef.current, {
      y: active ? -12 : 0,
      scale: active ? 1.035 : 1,
      duration: 0.85,
      ease: 'power3.out',
      overwrite: 'auto',
    })

    gsap.to(iccaLineRef.current, {
      width: active ? 64 : 40,
      backgroundColor: active
        ? '#FFFFFF'
        : 'rgba(255,255,255,0.4)',
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  // Tharun hover animation
  const animateTharun = (active) => {
    const duration = active ? 0.85 : 0.7

    gsap.to(tharunVisualRef.current, {
      scale: active ? 1.025 : 1,
      duration,
      ease: 'power3.out',
      overwrite: 'auto',
    })

    gsap.to(tharunHoverCardRef.current, {
      y: active ? -12 : 0,
      scale: active ? 1.025 : 1,
      duration,
      ease: 'power3.out',
      overwrite: 'auto',
    })

    gsap.to(tharunLineRef.current, {
      width: active ? 64 : 40,
      duration: 0.7,
      ease: 'power3.out',
      overwrite: 'auto',
    })

    gsap.to(ringsRef.current, {
      scale: active ? 1.08 : 1,
      opacity: active ? 0.4 : 0.25,
      duration: 1,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  // Parallax animation
  const updateParallax = () => {
    const vh = window.innerHeight || 900

    const applyShift = (el, range) => {
      if (!el) return

      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2
      const norm = (vh / 2 - center) / vh

      gsap.set(el, {
        y: norm * range,
      })
    }

    // Parallax uses outer wrappers only
    applyShift(iccaCardRef.current, 32)
    applyShift(tharunCardRef.current, 32)

    if (ringsRef.current && tharunCardRef.current) {
      const rect = tharunCardRef.current.getBoundingClientRect()

      const progress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / (vh + rect.height))
      )

      gsap.set(ringsRef.current, {
        rotation: progress * 45,
      })
    }
  }

  // Lenis integration
  useLenis(() => {
    updateParallax()
  })

  useEffect(() => {
    updateParallax()

    window.addEventListener('scroll', updateParallax, {
      passive: true,
    })

    window.addEventListener('resize', updateParallax)

    return () => {
      window.removeEventListener('scroll', updateParallax)
      window.removeEventListener('resize', updateParallax)
    }
  }, [])

  // Section background
  const sectionBg =
    hovered === 'icca'
      ? 'bg-[#FFF6F6]'
      : hovered === 'tharun'
        ? 'bg-[#F4F7FB]'
        : 'bg-white'

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`relative w-full py-16 sm:py-32 lg:py-40 lg:pb-20 transition-colors duration-700 ease-out ${sectionBg}`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">

        {/* SECTION HEADING */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end pb-10 sm:pb-20 border-b border-[#111111]/10">

          <div className="lg:col-span-7" data-work-reveal>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-none text-[#111111]">
              <SplitWords
                text="Selected Work."
                highlight={{ 'Work.': 'text-[#111111]' }}
              />
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right" data-work-reveal>
            <p className="text-sm sm:text-base text-[#6E6E73]">
              Some things we&apos;ve brought to life. More in the making.
            </p>
          </div>
        </div>

        {/* ===================================== */}
        {/* PROJECT 01 — ICCA */}
        {/* ===================================== */}

        <article
          onMouseEnter={() => {
            setHovered('icca')
            animateICCA(true)
          }}
          onMouseLeave={() => {
            setHovered(null)
            animateICCA(false)
          }}
          className="group pt-10 sm:pt-20 pb-14 sm:pb-28 border-b border-[#111111]/10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-end"
        >

          {/* ICCA VISUAL */}
          <a
            href="https://iccadvg.org"
            target="_blank"
            rel="noreferrer"
            data-work-frame
            className="lg:col-span-8 block overflow-hidden bg-[url('/icca_work1.png')] bg-cover"
          >


            <div
              ref={iccaVisualRef}
              className="relative min-h-[280px] sm:min-h-0 sm:aspect-[16/10] w-full p-5 sm:p-12 lg:p-16 flex flex-col justify-between overflow-hidden       transform-gpu will-change-transform">

              {/* RED BACKGROUND */}


              {/* TOP HEADER */}
              <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-medium tracking-[0.06em] uppercase text-white/80">
                <span>01 — Education / Web Experience</span>
                <span className="text-white shrink-0">
                  iccadvg.org
                </span>
              </div>

              {/* ICCA CONTENT */}
              <div
                ref={iccaCardRef}
                className="relative z-10 my-6 sm:my-auto"
              >
                <div
                  ref={iccaHoverCardRef}
                  className="inline-block bg-white px-5 py-4 sm:px-10 sm:py-7 shadow-xl transform-gpu will-change-transform"
                >
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-[#DB1A1A] mb-1.5 sm:mb-2">
                    Academic Institution
                  </p>

                  <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[0.95] text-[#111111]">
                    ICCA
                  </p>

                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#6E6E73]">
                    Interface College of Computer Applications
                  </p>
                </div>
              </div>

              {/* BOTTOM LABEL */}
              <div className="relative z-10 flex items-center gap-3">

                <span
                  ref={iccaLineRef}
                  className="h-[1px] w-10 bg-white/40"
                />

                <span className="text-[11px] sm:text-xs text-white/70">
                  Structured Academic Identity
                </span>
              </div>
            </div>
          </a>

          {/* ICCA DETAILS */}
          <div className="lg:col-span-4 space-y-4 sm:space-y-5">

            <span
              data-work-reveal
              className="text-xs font-medium tracking-[0.08em] uppercase text-[#DB1A1A] block"
            >
              BCA Education Portal
            </span>

            <h3
              data-work-reveal
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-[#111111]"
            >
              iccadvg.org
            </h3>

            <p
              data-work-reveal
              className="text-sm sm:text-base leading-relaxed text-[#52525B]"
            >
              An institutional digital experience for Interface College
              of Computer Applications (ICCA Portal) built around a crisp red-and-white
              academic identity theme and structured clarity.
            </p>

            <div data-work-reveal className="pt-2 sm:pt-3">
              <a
                href="https://iccadvg.org"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#111111] border-b border-[#111111]/25 pb-1 transition-colors duration-500 hover:border-[#DB1A1A] hover:text-[#DB1A1A]"
              >
                <span>Visit iccadvg.org</span>

                <span className="inline-block transition-transform duration-500 hover:translate-x-1 hover:-translate-y-1">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </article>

        {/* ===================================== */}
        {/* PROJECT 02 — THARUN SCIENTIFICS */}
        {/* ===================================== */}

        <article
          onMouseEnter={() => {
            setHovered('tharun')
            animateTharun(true)
          }}
          onMouseLeave={() => {
            setHovered(null)
            animateTharun(false)
          }}
          className="group pt-12 sm:pt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start"
        >

          {/* THARUN DETAILS */}
          <div className="lg:col-span-4 order-2 lg:order-1 space-y-4 sm:space-y-5 lg:pt-8">

            <span
              data-work-reveal
              className="text-xs font-medium tracking-[0.08em] uppercase text-[#0E1B3D] block"
            >
              Catelogue Business site
            </span>

            <h3
              data-work-reveal
              className="font-display lowercase text-[clamp(1.35rem,5.4vw,2.25rem)] lg:text-4xl font-semibold tracking-[-0.03em] text-[#111111]"
            >
              THARUNSCIENTIFICS.IN
            </h3>

            <p
              data-work-reveal
              className="text-sm sm:text-base leading-relaxed text-[#52525B]"
            >
              A modern, professional website for Tharun Scientifics, with a business-focused design and a secure, login-based catalogue management system.
            </p>

            <div data-work-reveal className="pt-2 sm:pt-3">
              <a
                href="https://tharunscientifics.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#111111] border-b border-[#111111]/25 pb-1 transition-colors duration-500 hover:border-[#0E1B3D] hover:text-[#0E1B3D]"
              >
                <span>Visit tharunscientifics.in</span>

                <span className="inline-block transition-transform duration-500 hover:translate-x-1 hover:-translate-y-1">
                  ↗
                </span>
              </a>
            </div>
          </div>

          {/* THARUN VISUAL */}
          <a
            href="https://tharunscientifics.in"
            target="_blank"
            rel="noreferrer"
            data-work-frame
            className="lg:col-span-7 lg:col-start-6 order-1 lg:order-2 block overflow-hidden bg-[#0E1B3D] border border-[#0E1B3D]/15"
          >
            <div
              ref={tharunVisualRef}
              className="relative min-h-[280px] sm:min-h-0 sm:aspect-[16/10] w-full p-5 sm:p-12 lg:p-14 flex flex-col justify-between overflow-hidden transform-gpu will-change-transform"
            >

              {/* DECORATIVE RINGS */}
              <svg
                ref={ringsRef}
                viewBox="0 0 400 400"
                fill="none"
                className="pointer-events-none absolute -right-16 -bottom-16 w-56 sm:w-96 opacity-25 will-change-transform"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="180"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                />

                <circle
                  cx="200"
                  cy="200"
                  r="120"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />

                <circle
                  cx="200"
                  cy="200"
                  r="60"
                  stroke="#93C5FD"
                  strokeWidth="1.5"
                />
              </svg>

              {/* TOP HEADER */}
              <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-medium tracking-[0.06em] uppercase text-white/70">
                <span>02 — Business / Digital Experience</span>

                <span className="text-white shrink-0">
                  tharunscientifics.in
                </span>
              </div>

              {/* THARUN CONTENT */}
              <div
                ref={tharunCardRef}
                className="relative z-10 my-6 sm:my-auto max-w-md"
              >
                <div
                  ref={tharunHoverCardRef}
                  className="will-change-transform"
                >
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-blue-300 mb-2 sm:mb-3">
                    Scientific Solutions
                  </p>

                  <p className="font-display text-2xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.04] text-white">
                    Tharun Scientifics
                  </p>

                  <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-white/65 leading-relaxed">
                    Precision commercial presentation built for clarity,
                    trust, and accessibility.
                  </p>
                </div>
              </div>

              {/* BOTTOM LABEL */}
              <div className="relative z-10 flex items-center gap-3">

                <span
                  ref={tharunLineRef}
                  className="h-[1px] w-10 bg-blue-300/50"
                />

                <span className="text-[11px] sm:text-xs text-white/70">
                  Navy &amp; Clinical White
                </span>
              </div>
            </div>
          </a>
        </article>
      </div>

      <div className='text-center text-3xl'>
        <p>.</p>
        <p>.</p>
        <p>.</p>
        More Products Coming Soon. <span className='text-red-500'>Stay Tuned! </span>
      </div>
    </section>
  )
}

export default SelectedWork
