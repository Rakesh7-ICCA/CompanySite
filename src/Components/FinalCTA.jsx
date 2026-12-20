import { useRef } from 'react'
import SplitWords from './SplitWords'
import { useSectionReveal } from '../hooks/useSectionReveal'

const FinalCTA = ({ onOpenInquiry }) => {
  const sectionRef = useRef(null)

  useSectionReveal(sectionRef, '[data-cta-surface]', { y: 28, duration: 0.9, clip: true })
  useSectionReveal(sectionRef, '[data-cta-reveal]', { y: 24, stagger: 0.1 })

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-white px-3 sm:px-6 lg:px-10 pb-4 sm:pb-8"
    >
      <div
        data-cta-surface
        className="mx-auto max-w-[1380px] bg-[#DB1A1A] text-white px-5 py-14 sm:px-12 sm:py-28 lg:px-20 lg:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-end">
          <div className="lg:col-span-8">
            <h2
              data-cta-reveal
              className="font-display text-[2rem] sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[1.03] sm:leading-[0.98]"
            >
              <SplitWords text="Something worth building starts with a conversation." />
            </h2>

            <p
              data-cta-reveal
              className="mt-5 sm:mt-8 max-w-xl text-[15px] sm:text-xl leading-relaxed text-white/90"
            >
              Have an idea, a challenge, or something that could work better? Let&apos;s explore
              what we can create together.
            </p>
          </div>

          <div
            data-cta-reveal
            className="lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:justify-end space-y-3 sm:space-y-4"
          >
            <button
              type="button"
              onClick={onOpenInquiry}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#111111] px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-medium text-white hover:bg-white hover:text-[#111111] transition-colors duration-300 cursor-pointer"
            >
              <span>Start a Project</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </button>

            <p className="text-xs sm:text-sm text-white/80">
              Have something in mind? Tell us about it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
