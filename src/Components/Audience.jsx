import { useRef } from 'react'
import SplitWords from './SplitWords'
import { useSectionReveal } from '../hooks/useSectionReveal'

const audiences = [
  {
    num: '01',
    title: 'Education & Institutions',
    description:
      'Building meaningful digital platforms that improve accessibility, communication, and learning experiences.',
  },
  {
    num: '02',
    title: 'Businesses',
    description:
      'Helping businesses establish their digital presence, streamline operations, and build custom technology solutions.',
  },
  {
    num: '03',
    title: 'Startups & Technology Teams',
    description:
      'Turning ambitious ideas into functional digital products, scalable systems, and innovative experiences.',
  },
]

const Audience = () => {
  const sectionRef = useRef(null)

  useSectionReveal(sectionRef, '[data-audience-reveal]', { y: 28, stagger: 0.08 })

  return (
    <section
      id="partners"
      ref={sectionRef}
      className="relative w-full bg-[#FFF6F6] py-16 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-14">
        <div className="max-w-4xl pb-10 sm:pb-20" data-audience-reveal>
          <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#DB1A1A] mb-3 sm:mb-4">
            Who We Work With
          </p>
          <h2 className="font-display text-[1.95rem] sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.06] sm:leading-[1.03] text-[#111111]">
            <SplitWords
              text="Different challenges."
              wordClassName="text-[#111111]"
            />{' '}
            <SplitWords
              text="One shared ambition."
              wordClassName="text-[#DB1A1A]"
            />
          </h2>
        </div>

        {/* Clean Unboxed Horizontal Editorial Rows */}
        <div className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
          {audiences.map((item) => (
            <div
              key={item.num}
              data-audience-reveal
              className="group grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-4 md:gap-10 py-7 sm:py-12 items-baseline"
            >
              <div className="md:col-span-2">
                <span className="inline-block font-display text-xl sm:text-2xl font-semibold text-[#DB1A1A] transition-transform duration-300 group-hover:translate-x-2">
                  {item.num}
                </span>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111111] transition-transform duration-300 group-hover:translate-x-1.5">
                  {item.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm sm:text-base leading-relaxed text-[#52525B]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Audience
