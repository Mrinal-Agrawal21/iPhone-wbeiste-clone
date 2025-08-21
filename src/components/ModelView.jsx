import { View, PerspectiveCamera} from '@react-three/drei'
import React from 'react'
import Lights from './Lights'
import * as THREE from 'three'
import { Suspense } from 'react'
import Iphone from './Iphone'
import { OrbitControls } from '@react-three/drei'
import { Html } from '@react-three/drei'
const ModelView = ({index,groupRef,gsapType,cameraControlRef,setRotationState,item,size}) => {
    
  return (
    <View
    index ={index}
    id = {gsapType}
    className={`w-full h-full ${index == 2} ? 'right-[-100%]': '' `}
    >
      <ambientLight intensity={0.3} />
      <PerspectiveCamera makeDefault position={[0,0,4]} />
      <Lights/>
      <OrbitControls ref={cameraControlRef} makeDefault enableZoom = {false} enablePan = {false} rotateSpeed={0.4} target = {new THREE.Vector3(0,0,0)} onEnd={() => setRotationState(cameraControlRef.current.getAzimuthalAngle())}/>
      <group ref={groupRef} name={`${index === 1 ? 'small' : 'large'}`} position={[0,0,0]}>
        <Suspense fallback={
          <Html>
            <div className='text-transparent'>Loading...</div>
          </Html>
        }>
          <Iphone scale={index === 1 ? [15, 15, 15] : [17, 17, 17]} item={item} size={size} />
        </Suspense>
      </group>
    </View>
  )
}

export default ModelView

