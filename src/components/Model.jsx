import { useGSAP } from '@gsap/react'
import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { models, sizes } from '../constants'
import * as THREE from 'three'
import ModelView from './ModelView'
import { Canvas } from '@react-three/fiber'
import { View } from '@react-three/drei'
const Model = () => {
    const [size,setSize] = useState('small')
    const [model,setModel] = useState({
        title: models[0].title,
        color: models[0].color,
        img: models[0].img,
    })

    // camera control for the model view
    const cameraControlSmall = useRef()
    const cameraControlLarge = useRef()

    // models
    const small = useRef(new THREE.Group())
    const large = useRef(new THREE.Group())
    // Rotation
    const [smallRotation,setSmallRotation] = useState(0)
    const [largeRotation,setLargeRotation] = useState(0)
    useGSAP(() => {
        gsap.to('#heading',{
            opacity:1,
            y:0,
        
        })
    },[])
  return (
    <section className='sm:py-32 py-20 sm:px-10 px-5 bg-black'>
        <div className='mx-auto relative max-w-[1120px]'>
            <h1 id='heading' className='text-gray-400 lg:text-6xl md:text-5xl text-3xl lg:mb-0 mb-5 font-medium opacity-0 translate-y-20'>Take a Closer Look</h1>
            <div className='flex flex-col items-center mt-5'>
                <div className='w-full h-screen'>
                    {size === "small" ? (
                        <ModelView 
                        index={1}
                        groupRef={small}
                        gsapType="view1"
                        cameraControlRef={cameraControlSmall}
                        setRotationState={setSmallRotation}     
                        item={model}
                        size={size}
                        />
                     ) : (
                        <ModelView 
                        index={2}
                        groupRef={large}
                        gsapType="view2"
                        cameraControlRef={cameraControlLarge}
                        setRotationState={setLargeRotation} 
                        item={model}
                        size={size}
                        />
                    )}
                    <Canvas className='w-full h-screen ' style={{position:'fixed',top:0,left:0,bottom:0,right:0,overflow:'hidden' }} eventSource={document.getElementById('root')}>
                        <View.Port />
                    </Canvas>
                </div>
                <div className='mx-auto w-full'>
                    <p className='text-sm font-light text-center mb-5 text-white'>{model.title}</p>
                    <div className='flex justify-center items-center'>
                        <ul className='flex items-center justify-center px-4 py-4 rounded-full bg-zinc-900 backdrop-blur'>
                            {models.map((item,index)=>(
                                <li key={index} className='cursor-pointer h-6 w-6 rounded-full mx-2' style={{backgroundColor:item.color[0]}} onClick={() => setModel(item)}></li>
                            ))}
                        </ul>
                        <button className='flex items-center justify-center p-1 rounded-full bg-zinc-900 backdrop-blur ml-3 gap-1'>
                            {sizes.map(({label,value})=>(
                                <span key={label} className='cursor-pointer w-10 h-10 text-sm flex justify-center items-center bg-white text-black rounded-full transition-all' style={{backgroundColor:value === size ? 'white' : 'transparent',color:value === size ? 'black' : 'white'}} onClick={()=>setSize(value)}>
                                    {label}
                                </span>
                            ))}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Model