
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Screen3 = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const words = gsap.utils.toArray('.reveal-word')

    gsap.to(words, {
      opacity: 1,
      stagger: 0.05,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
      },
    })

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [])

  return (
    <section ref={sectionRef} className=" sticky top-0 h-[90vh]">
      <div className="h-full flex flex-col manrope">

        <p className="w-1/2 font-semibold bg-black text-5xl text-white rounded-b-2xl px-3 py-2">
          Our Capabalities
        </p>

        <div className="flex-1 flex items-center justify-center px-8">
          <div className="max-w-6xl text-center text-3xl md:text-5xl leading-snug font-medium">

            <p>
              {`We turn ideas into meaningful digital experiences. From websites to custom-built software, we create with purpose. We simplify complex processes through thoughtful technology. Every solution is designed to move your business forward.`.split(' ').map((word, i) => (
                <span key={i} className="reveal-word inline-block opacity-[0.15] mr-2">
                  {word}
                </span>
              ))}
            </p>

     
          </div>
        </div>

      </div>
    </section>
  )
}

export default Screen3
