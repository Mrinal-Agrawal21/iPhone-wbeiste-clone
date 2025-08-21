import React, { useEffect, useRef, useState } from 'react'
import { hightlightsSlides } from '../constants'
import {replayImg,playImg,pauseImg} from '../utils'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
const VideoCarousel = () => {
    const videoRef = useRef([]);
    const videoSpanRef = useRef([]);
    const videoDivRef = useRef([]);

    const [video,setVideo] = useState({
        isEnd:false,
        startPlay: false,
        isLastVideo: false,
        isPlaying: false,
        videoId: 0,
    });

    const{isEnd,isLastVideo,startPlay,videoId,isPlaying} = video;


    useGSAP(() => {
        gsap.to(".slider", {
            x: `-${videoId * 100}%`,
            ease: "power2.inOut",
            duration: 1,
        });

        gsap.to('#video',{
            scrollTrigger:{
                trigger:'#video',
                toggleActions:'restart none none none',
            },
            onComplete:()=>{
                setVideo((prevVideo)=>({...prevVideo,startPlay:true,isPlaying:true}))
            }
        })
    },[isEnd,videoId])

   
    const [loadedData,setLoadedData] = useState([]);
   
   
    useEffect(()=>{
        if(videoRef.current[videoId ]){
            if(!isPlaying){
                videoRef.current[videoId].pause();
            }else{
                startPlay && videoRef.current[videoId].play();
            }
        }
    },[startPlay,videoId,isPlaying,loadedData])

    const handleLoadMetaData = (i,e) => setLoadedData((prev)=>([...prev,e]))

    useEffect(()=>{
        let currentProgress = 0;
        let span = videoSpanRef.current;
        let video = videoRef.current;
       if(span[videoId]){
        let anim = gsap.to(span[videoId],{
            onUpdate:()=>{
                const progress = Math.ceil (anim.progress())
                if(progress != currentProgress){
                    currentProgress = progress;
                    
                    gsap.to(videoDivRef.current[videoId],{
                        width: window.innerWidth < 760
                        ? '10vw'
                        : window.innerWidth < 1200
                        ? '10vw'
                        : '4vw'
                    })
                    gsap.to(span[videoId],{
                        width: `${currentProgress}%`,
                        backgroundColor:'white'
                    })
                }
            },
            onComplete:()=>{
                
            }
        })
       }
    },[videoId,startPlay])

    const handleProcess = (type) => {
        switch(type){
            case 'video-end':
                setVideo((prevVideo) => ({
                    ...prevVideo,
                    isEnd: true,
                    videoId: prevVideo.videoId + 1,
                    isPlaying: true, // start next video
                  }));
                  break;
            case 'video-last':
                setVideo((prevVideo)=>({...prevVideo,isLastVideo:true}))
                break;
            case 'video-reset':
                setVideo((prevVideo)=>({...prevVideo,isLastVideo:false,videoId:0}))
                break;
            case 'play':
                setVideo((prevVideo)=>({...prevVideo,isPlaying:!prevVideo.isPlaying}))
                break;
            case "pause":
                    videoRef.current[videoId]?.pause()
                    setVideo({...video, isPlaying:false})
                    break
            default:
                return video;
        }
    }
  return (
    <>
     <div className='flex items-center'>
        {hightlightsSlides.map((slide,index)=>(
            <div key={slide.id} className='slider sm:pr-20 pr-10 p-5'>
                <div className='relative sm:w-[70vw] w-[88vw] md:h-[70vh] sm:h-[50vh] h-[35vh]'>
                    {/* <video src={slide.video} autoPlay muted loop></video> */}
                    <div className='w-full h-full flex items-center justify-center rounded-3xl overflow-hidden bg-black'>
                        <video id='video' 
                        ref={(el)=>videoRef.current[index] = el}
                        onPlay={()=>setVideo({...video,isPlaying:true})}
                        muted playsInline={true} preload='auto'
                        onLoadMetadata={(e)=>handleLoadMetaData(index,e)}
                        onEnded={() =>
                            index !== hightlightsSlides.length - 1
                              ? handleProcess("video-end")
                              : handleProcess("video-last")
                          }>
                            <source src={slide.video} type='video/mp4' />
                        </video>
                    </div>

                    <div className='absolute top-12 left-[5%] z-10'>
                        {slide.textLists.map((text,index)=>(
                            <p key={index} className='text-white md:text-2xl text-xl font-medium'>{text}</p>
                        ))}
                    </div>
                </div>
            </div>
        ))}
     </div>

     <div className='relative flex justify-center items-center mt-10'>
        <div className='flex justify-center items-center py-5 px-7 bg-zinc-900 backdrop-blur rounded-full'>
            {videoRef.current.map((_,index)=>(
                <span key={index} ref={(el)=>videoSpanRef.current[index] = el} className='w-3 h-3 rounded-full bg-gray-200 relative cursor-pointer mx-2'>
                    <span ref={(el)=>videoSpanRef.current[index] = el} className='absolute w-full h-full rounded-full'></span>
                </span>
            ))}
        </div>
        <button className='ml-4 p-4 rounded-full bg-zinc-900 backdrop-blur flex justify-center items-center'>
            <img src={isLastVideo? replayImg : !isPlaying? playImg : pauseImg} alt={isLastVideo ? 'replay' : !isPlaying ? 'play' : 'pause'} onClick={isLastVideo ? () => handleProcess('video-reset') : !isPlaying ? () => handleProcess('play') : () => handleProcess('pause')} />
        </button>
     </div>
    </>
  )
}

export default VideoCarousel