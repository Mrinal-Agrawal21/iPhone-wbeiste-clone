import React, { useRef } from 'react'
import {chipImg,frameImg, frameVideo} from '../utils'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
const Chip = () => {
    const videoRef = useRef();
    useGSAP(() => {
        gsap.from('#chip', {
            scrollTrigger: {
                trigger: '#chip',
                start: '20% bottom',
            },
            opacity:0,
            scale:2,
            duration:2,
            ease:'power2.inOut'
        });
        gsap.utils.toArray('.g_text').forEach((el) => {
            gsap.to(el, {
              scrollTrigger: {
                trigger: el,
                start: 'top 80%', // when the element enters viewport
                toggleActions: 'play none none reverse',
              },
              opacity: 1,
              y: 0,
              duration: 1.2,
              ease: 'power2.out',
            });
          });
    }, []);
  return (
    <section className='sm:py-32 py-20 sm:px-10 px-5 bg-black'>
        <div className='mx-auto relative max-w-[1120px]'>
            <div id='chip' className='flex justify-center items-center w-full my-20'>
                <img src={chipImg} alt="chip-img" width={180} height={180} />
            </div>
            <div className='flex flex-col items-center'>
                <h2 className='text-4xl md:text-7xl font-semibold text-center text-white'>
                    A17 Pro Chip <br />
                    A monster win for gaming
                </h2>
                <p className='text-gray-400 font-semibold text-xl md:text-2xl py-10 text-center'>
                    Its Here .The biggest redesign in Apple GPUs
                </p>
            </div>
            <div className='mt-10 md:mt-20 mb-14'>
                <div className='relative h-full flex flex-col justify-center items-center'>
                    <div className='overflow-hidden relative'>
                        <img src={frameImg} alt="frame-img" className='bg-transparent relative z-10'/>
                        <div className='absolute top-[5%] left-[2.5%] w-[95%] h-[90%] rounded-[56px] overflow-hidden'>
                            <video className='w-full h-full object-cover pointer-events-none' playsInline preload='none' autoPlay muted ref={videoRef} loop>
                                <source src={frameVideo} type="video/mp4" />
                            </video>
                        </div>
                    </div>
                    <p className='text-gray-400 font-semibold text-center mt-3'>Honkai: Star Rail</p>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start w-full max-w-6xl mx-auto px-4 mt-[50px]">
                    {/* LEFT SECTION */}
                    <div className="flex flex-col gap-16 md:gap-24 flex-1">
                        <div className="flex justify-center md:justify-start items-center">
                        <p className="text-gray-400 max-w-md text-lg md:text-xl font-semibold opacity-0 translate-y-[100px] g_text">
                            iPhone 15 Pro is{" "}
                            <span className="text-white">
                            the first iPhone to feature an aerospace grade titanium design
                            </span>
                            , using the same alloy that spacecraft use for mission to MARS
                        </p>
                        </div>

                        <div className="flex justify-center md:justify-start items-center">
                        <p className="text-gray-400 max-w-md text-lg md:text-xl font-semibold opacity-0 translate-y-[100px] g_text">
                            Titanium has one of the best strength-to-weight ratios of any metal,
                            making these our{" "}
                            <span className="text-white">lightest Pro models ever</span>. You will
                            notice the difference the moment you pick one up.
                        </p>
                        </div>
                    </div>

                    {/* RIGHT SECTION */}
                    <div className="flex flex-col flex-1 justify-center items-center md:items-start opacity-0 translate-y-[100px] g_text mt-10 md:mt-0 md:ml-16">
                        <p className="text-gray-400 text-xl font-normal md:font-semibold">New</p>
                        <p className="text-white text-3xl md:text-5xl font-normal md:font-semibold my-2">
                        Pro Class GPU
                        </p>
                        <p className="text-gray-400 text-xl font-normal md:font-semibold">
                        With 6 Cores
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </section>
  )
}

export default Chip