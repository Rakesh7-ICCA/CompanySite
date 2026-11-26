import gsap from 'gsap';
import React, { useLayoutEffect } from 'react'

const HeroLoad = ({timeLine}) => {

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const tl = timeLine

            tl.to("#logCont", {
                height: "3rem"
            })
            tl.to("#logCont", {
               
                opacity: 0,
                display: "none"
            })

            tl.to(".gridLoadItems",{
                yPercent: -100,
                stagger: 0.05
            })

        })

        return () => ctx.revert();
    });
    return (
        <>

            <div className='grid grid-cols-10 grid-rows-1 h-screen w-full z-50 absolute top-0 left-0'>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
                <div className="gridLoadItems bg-red-400"></div>
            </div>

            <div className='h-screen z-60 absolute top-0 left-0 w-full flex items-center overflow-hidden justify-center'>
                
                <div id="logCont" className='h-50'>
                <img src="/favicon.svg" alt="logo" className='h-full w-full'/>

                </div>
            </div>
        </>
    )
}

export default HeroLoad