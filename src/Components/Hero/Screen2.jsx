
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import React, { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const features = [
    {
        icon: '⤢',
        title: 'Elastic scalability',
        description:
            "Manage massive scale effortlessly, whether you're a big company or just starting out."
    },
    {
        icon: '✧',
        title: 'Demo & Geo reports',
        description:
            "Yes, it's a standard. But we keep track of exactly where your users are from."
    },
    {
        icon: '✦',
        title: 'UTM & Referrers tracking',
        description:
            'All the traffic from your companies and websites will be shown without data loss.'
    },
    {
        icon: '◎',
        title: 'Global performance',
        description:
            'Automatically route traffic to over 100 edge locations around the globe.'
    },
    {
        icon: '♧',
        title: 'User first protection',
        description:
            'Automatically caches your site to ensure that even if a backend service goes down, your site stays up.'
    },
    {
        icon: '▤',
        title: 'Serverless Storage',
        description:
            'Accelerate development with databases for the fastest frontends.'
    }
]

const Screen2 = () => {
    const refL = useRef(null)

    useGSAP(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#trigger',
                start: 'top 70%',
                end: '+=800',
                scrub: 1,
                pin: true,
                invalidateOnRefresh: true,
                // markers: true,
            }
        })

        // Center outward reveal
        tl.fromTo(
            '#manifestoContent',
            {
                clipPath: 'inset(50% 50% 50% 50%)',
            },
            {
                clipPath: 'inset(0% 0% 0% 0%)',
                ease: 'none',
                duration: 1,
            }
        )

        // Heading animation
        tl.from(
            '.manifesto-heading',
            {
                y: 40,
                opacity: 0,
                stagger: 0.2,
                duration: 0.5,
            }
        )


        
        // Features heading
        tl.from(
            '.features-title',
            {
                y: 30,
                opacity: 0,
                duration: 0.4,
            }
        )
        tl.from('.feature-grid', {
            y: 30,
            opacity: 0,
            duration: 0.4,
        })
        
        // Feature cards stagger
        tl.from(
            '.feature-card',
            {
                y: 40,
                opacity: 0,
                rotate: '8deg',
                scale: 0.95,
                stagger: 0.12,
                duration: 0.5,
            }
        )


        // Card hover interaction
        const cards = gsap.utils.toArray('.feature-card')

        cards.forEach((card) => {
            card.addEventListener('mouseenter', () => {
                gsap.to(cards, {
                    filter: 'blur(5px)',
                    opacity: 0.35,
                    scale: 0.97,
                    duration: 0.3,
                    overwrite: true,
                })

                gsap.to(card, {
                    filter: 'blur(0px)',
                    opacity: 1,
                    scale: 1.04,
                    duration: 0.3,
                    overwrite: true,
                })
            })

            card.addEventListener('mouseleave', () => {
                gsap.to(cards, {
                    filter: 'blur(0px)',
                    opacity: 1,
                    scale: 1,
                    duration: 0.3,
                    overwrite: true,
                })
            })
        })

    }, { scope: refL })

    return (
        <section
            ref={refL}
            className="min-h-[130vh] w-full relative overflow bg-radial-[at_25%_-30%] from-red-300 manrope flex items-center justify-center"
        >

            <div id="trigger" className="absolute top-0" />

            {/* Background text */}
            <div className="flex items-center justify-center">
                <span className="text-5xl md:text-8xl font-bold">
                    Our
                </span>

                <span className="text-5xl md:text-8xl font-bold ml-6">
                    Manifesto
                </span>
            </div>

            {/* Black Revealing Card */}
            <div
                id="manifestoContent"
                className="absolute inset-0 w-full h-[130vh] bg-black text-white z-10 px-4 py-10 sm:px-6 md:px-12 md:py-14"
            >

                <div className="max-w-6xl mx-auto">

                    {/* Manifesto Heading */}
                    <div className="mb-8 md:mb-12">

                        <p className="manifesto-heading text-4xl sm:text-5xl md:text-7xl font-bold">
                            Our <span className="text-red-500">Manifesto</span>
                        </p>

                        <p className="manifesto-heading text-gray-400 text-sm sm:text-base md:text-xl mt-4 max-w-2xl leading-relaxed">
                            We don't just write code to meet a spec.
                            We believe that every client solution deserves
                            the craftsmanship, scalability, and vision of
                            a flagship product.
                        </p>

                    </div>

                    {/* Features Heading */}
                    <div className="features-title mb-5 md:mb-8">
                        <h2 className="text-2xl md:text-6xl font-bold">
                            Basic features
                            <span className="text-red-500">.</span>
                        </h2>
                    </div>

                    {/* Features Grid */}
                    <div id='' className="feature-grid grid overflow-hidden grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3 bg-zinc-800 p-2 rounded-2xl md:rounded-3xl">

                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card group relative min-h-[155px] sm:min-h-[175px] md:min-h-[220px] rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-8 bg-zinc-100 text-black border-2 transition-colors duration-300 cursor-pointer
                                hover:border-red-400
                                "
                            >

                                {/* Icon */}
                                <div className="w-8 h-8 md:w-11 md:h-11 rounded-full bg-black text-white flex items-center justify-center text-base md:text-xl mb-3 md:mb-5 group-hover:bg-red-500 transition-colors duration-300">
                                    {feature.icon}
                                </div>

                                {/* Title */}
                                <h3 className="font-bold text-xs sm:text-sm md:text-lg mb-2 md:mb-3 leading-snug">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-[10px] sm:text-xs md:text-base leading-relaxed text-zinc-500">
                                    {feature.description}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Screen2
