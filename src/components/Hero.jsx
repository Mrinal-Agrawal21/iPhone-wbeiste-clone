import React, { useEffect, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { heroVideo , smallHeroVideo} from '../utils'
const Hero = () => {
    const [videoSrc, setVideoSrc] = useState(window.innerWidth < 760 ? smallHeroVideo : heroVideo)
    const handleResize = () => {
        setVideoSrc(window.innerWidth < 760 ? smallHeroVideo : heroVideo)
    }
    useEffect(() => {
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])
    useGSAP(() => {
        gsap.to('#hero-title', {
            opacity: 1,
            delay: 2,
        })
        gsap.to('#cta', {
            opacity: 1,
            y: -50,
            delay: 2,
        })
    })
  return (
    <section className='w-full  nav-height bg-black relative'>
        <div className='h-5/6 w-full  flex-col items-center'>
            <p id='hero-title' className='text-center font-semibold text-3xl text-gray-100 opacity-0 max-md:mb-10'>iPhone 15 Pro</p>
            <div className='md:w-10/12 w-9/12 flex items-center justify-center mx-auto'>
                <video 
                    className='pointer-events-none' 
                    autoPlay 
                    muted 
                    playsInline={true} 
                    key={videoSrc}
                >
                    <source src={videoSrc} type='video/mp4' />
                </video>
            </div>
        </div>
        <div id='cta' className='flex flex-col items-center opacity-0 translate-y-20'>
            <a href="#highlights" className='px-5 py-2 text-white rounded-3xl bg-blue-400 my-5 hover:bg-transparent border border-transparent hover:border hover:text-blue-700 hover:border-blue-700 transition-all'>Buy Now</a>
            <p className='font-normal text-white text-xl'>From  $199/month or $999</p>
        </div>
    </section>
  )
}

export default Hero