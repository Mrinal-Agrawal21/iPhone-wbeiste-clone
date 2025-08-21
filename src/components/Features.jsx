import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { explore1Img, exploreVideo, explore2Img } from '../utils'

gsap.registerPlugin(ScrollTrigger)

const Features = () => {
  const videoref = useRef();

  useGSAP(() => {
    gsap.to('#feature-title', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
    });

    gsap.utils.toArray('.g_grow').forEach((img) => {
      gsap.to(img, {
        opacity: 1,
        scale: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: img,
          start: 'top 80%',
          end: 'bottom 60%',
          scrub: 1.5,
        },
      });
    });
    gsap.to('.g_text', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.g_text',
        start: 'top 80%',
        end: 'bottom 60%',
        scrub: 1.5,
      },
    });
  }, []);

  return (
    <section className="min-h-screen sm:py-32 py-20 sm:px-10 px-5 bg-zinc-900 relative">
      <div className="mx-auto relative max-w-[1120px]">
        <div className="mb-12 w-full">
          <h1
            id="feature-title"
            className="text-gray-400 lg:text-6xl md:text-5xl text-3xl lg:mb-0 mb-5 font-medium opacity-0 translate-y-20"
          >
            Explore the full story
          </h1>
        </div>

        <div className="flex flex-col justify-center items-center">
          <div className="mt-32 mb-24 pl-24">
            <h2 className="text-white text-5xl lg:text-7xl font-semibold">
              iPhone
            </h2>
            <h2 className="text-white text-5xl lg:text-7xl font-semibold">
              Forged in Titanium
            </h2>
          </div>

          <div className="flex flex-col gap-4 items-center justify-center sm:px-10">
            {/* Video */}
            <div className="relative h-[50vh] w-full flex items-center">
              <video
                playsInline
                id="exploreVideo"
                className="w-full h-full object-cover object-center"
                preload="none"
                muted
                autoPlay
                ref={videoref}
              >
                <source src={exploreVideo} type="video/mp4" />
              </video>
            </div>

            {/* Images */}
            <div className="flex flex-col w-full relative">
              <div className="w-full flex flex-col md:flex-row gap-5 items-center">
                {/* Image 1 */}
                <div className="overflow-hidden flex-1 h-[50vh]">
                  <img
                    src={explore1Img}
                    className="w-full h-full object-cover object-center scale-150 opacity-0 g_grow"
                    alt="titanium"
                  />
                </div>
                {/* Image 2 */}
                <div className="overflow-hidden flex-1 h-[50vh]">
                  <img
                    src={explore2Img}
                    className="w-full h-full object-cover object-center scale-150 opacity-0 g_grow"
                    alt="titanium2"
                  />
                </div>
              </div>
              <div className='flex md:flex-row flex-col justify-between items-start gap-24'>
                <div className='flex-1 flex justify-center items-center'>
                  <p className='text-gray-400 max-w-md text-lg md:text-xl font-semibold opacity-0 translate-y-[100px] g_text'>
                    iPhone 15 pro is {' '}
                    <span className='text-white'>
                       the first iPhone to feature an aerospace grade titanium design 
                    </span>,
                    using the same alloy that spacecraft use for mission to MARS 
                  </p>
                </div>
                <div className='flex-1 flex justify-center items-center'>
                  <p className='text-gray-400 max-w-md text-lg md:text-xl font-semibold opacity-0 translate-y-[100px] g_text'>
                    Titanium has of the best strength-to-weight ratio of any metal , making these our {' '}
                    <span className='text-white'>
                       lightest Pro models ever
                    </span>,
                    You will notice the difference the moment you pick up one 
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
