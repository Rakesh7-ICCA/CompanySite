import React, { useEffect, useLayoutEffect, useRef } from 'react'
import Navbar from './Navbar'
import Screen2 from './Hero/Screen2'
import Screen3 from './Hero/Screen3'
import Screen4 from './Hero/Screen4'
import gsap from 'gsap'
import { Link } from 'react-router-dom'
import { FaHamburger } from 'react-icons/fa'
import { RiMenuFill } from 'react-icons/ri'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(SplitText)

const Hero = ({ timeLine }) => {
    const headingRef = useRef(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const split = SplitText.create(headingRef.current, {
                type: 'chars',
                // charsClass: 'char',
                mask: 'chars'
            })

            const tl = timeLine

            tl.from("#navLogo", {
                x: "-100",
                opacity: 0,
                ease: 'power4.out'
            }, "<95%")

            tl.from("#navLinks a", {
                x: 100,
                opacity: 0,
                stagger: "0.1"
            }, "<100%")

            tl.from(split.chars, {
                yPercent: 100,
                stagger: 0.01,
                ease: 'power4.out',
            }, "<55%")

            tl.from("#hero-cta", {
                y: 50,
                opacity: 0,
                stagger: 0.1
            })

        })

        return () => ctx.revert()
    }, [])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(topRef.current, {
                xPercent: -50,
                duration: 30,
                ease: "none",
                repeat: -1,
            });

            gsap.fromTo(
                bottomRef.current,
                { xPercent: -50 },
                {
                    xPercent: 0,
                    duration: 15,
                    ease: "none",
                    repeat: -1,
                }
            );
        });

        return () => ctx.revert();
    }, []);
    const topRef = useRef(null);
    const bottomRef = useRef(null);

    const text = "From ideation to product ";


    return (
        <>
            <div className='manrope font-medium h-dvh w-full bg-radial-[at_25%_130%] from-red-300 px-4 flex flex-col'>

                {/* Navigation Bar */}
                <div id='navigationBar' className='h-[10vh] overflow-hidden flex items-center  justify-between'>
                    <div id='navLogo' className='flex text-lg md:text-2xl items-center'>
                        <div id='imgLogo' className='h-10 md:h-12'>
                            <img src="/favicon.svg" alt="" className='h-full object-cover' />
                        </div>
                        <p className='leading-tight ml-2 font-medium'>Interface <br /> Labs</p>
                    </div>
                    <div id='navLinks' className='md:flex hidden text-xl *:mx-4'>
                        <Link to="/">Home</Link>
                        <Link to="/">work</Link>
                        <Link to="/">Vision</Link>
                        <Link to="/">Team</Link>
                        <Link to="/">About</Link>
                    </div>

                    <div id='hamBurger' className='md:hidden'>
                        <RiMenuFill className='text-4xl' />
                    </div>
                </div>

                {/* Screen 1 */}
                <div className='flex flex-1 shrink-0'>
                    <div id='Left' className='w-full lg:w-10/12 relative h-full'>
                        <div className='absolute bottom-10'>

                            <p
                                ref={headingRef}
                                id="hero-headLine"
                                className='text-5xl lg:text-8xl overflow-hidden'
                            >
                                We Build Digital <span className='text-red-600'>Interface</span>, That Move Businesses Forward.
                            </p>

                            <div className='mt-4 flex gap-6'>
                                <button id='hero-cta' className='bg-red-500 p-2 text-white px-4 rounded-full'>
                                    Start Product with us ?
                                </button>

                                <button id='hero-cta' className='bg-white p-2 text-red-500 px-4 rounded-full'>
                                    Contact us ?
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <Screen2 />

            <div>
                <Screen3 />
                <Screen4 />

            </div>
        </>
    )
}

export default Hero