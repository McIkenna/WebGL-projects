
import './App.css'
import {useRef, Suspense } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import {FirstPersonControls, 
  OrbitControls, 
  TrackballControls, 
  GizmoHelper, GizmoViewcube, GizmoViewport, 
  useHelper,
useTexture} from '@react-three/drei'
import { 
  SpotLightHelper, 
  TextureLoader, 
  RepeatWrapping,
  Color, 
  DirectionalLightHelper, 
  CameraHelper} from 'three'
import {useControls} from 'leva'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader'
// import { TextureLoader } from 'three/examples/jsm/loaders/TextureLoader'
// import {BlenderLoader} from 'three/examples/jsm/loaders/BlenderLoader'


// Create a light component with helper
// This will create a spotlight with a helper to visualize its position and direction
// The light's angle, intensity, and penumbra can be controlled using Leva controls
const LightWithHelper = () => {
  const lightRef = useRef()
  const {angle, intensity, penumbra} = useControls({
    angle: Math.PI / 200,
    penumbra: { value: 0.5, min: 0, max: 1, step: 0.01 },
    intensity: { value: 50, min: 0, max: 100, step: 1 }
  })
  useHelper(lightRef, SpotLightHelper, 'blue')

  return (
    <spotLight
      ref={lightRef}
      penumbra={penumbra}
      position={[-1, 5, 1]}
      angle={angle}
      intensity={intensity}
      // castShadow
      />
  )
}

// Create a box mesh component
// This will rotate the box mesh continuously
const BoxMesh = () => {
  
  const meshRef = useRef()

    useFrame(() => {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
      meshRef.current.rotation.z += 0.01

  },[])


  return (
    <mesh position={[0, 0, -1]} ref={meshRef}>
      <boxGeometry
        args={[2, 2, 2]}
        position={[0, -1, 0]} />
      <meshPhongMaterial color={'#ff0000'} />
    </mesh>
  )
}

// Create a sphere mesh component
const SphereMesh = () => {
  return (
    <mesh position={[0, 0, 2]}>
      <sphereGeometry />
      <meshPhongMaterial color={'#ff0000'} />

    </mesh>
  )
}

// Create a model component
// This will load a GLTF model and apply rotation to it
const Model = () => {
  const shoeRef = useRef()
  const gltf = useLoader(GLTFLoader, '/Nike Shoe V2.glb');

  //  useFrame(() => {
  //     shoeRef.current.rotation.y += 0.01

  // },[])
  return (
  <primitive 
  ref={shoeRef}
  object={gltf.scene} 
  position={[0, 0.5, 0]} 
  rotation={[Math.PI / 3, Math.PI / 1.4, Math.PI/6]}
  scale={[4, 4, 4]} />)
}

// const secondModel = () => {
//   const newModel = useLoader(GLTFLoader, '/DamagedHelmet.blend');
//   return <primitive
//   object={newModel.scene}
//   position={[0, 0, 0]}
//   scale={[0.1, 0.1, 0.1]} />
// }


// Sphere with texture
const SphereWithTexture = () => {
  const sphereRef = useRef()
  // const texture = useLoader(TextureLoader, '/GroundDirtWeedsPatchy004_COL_2K.jpg') // This is one way to add texture to a mesh
const texture = useTexture('/56209-O8I7SX-996.jpg') // Another method of adding Texture
texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(3, 3)

  useFrame(() => {
    sphereRef.current.rotation.x += 0.01
    sphereRef.current.rotation.y += 0.01
    sphereRef.current.rotation.z += 0.01
  })
  return (
    <mesh 
    ref={sphereRef}
    position={[-0.3, 0.3, 0.43]} scale={[0.25, 0.25, 0.25]}>
      rotation={[Math.PI / 3, Math.PI / 1.4, Math.PI/6]}
      <sphereGeometry  />
      <meshStandardMaterial map={texture} />
    </mesh>
  )

}

//update scene color
const UpdateSceneColor = () => {
  const {scene} = useThree();
  // scene.background = new Color('cyan'); // This will change the background color of the scene to cyan
  const textureBackground = useTexture('/GroundDirtWeedsPatchy004_BUMP_2K.jpg')
  textureBackground.wrapS = RepeatWrapping
  textureBackground.wrapT = RepeatWrapping
  textureBackground.repeat.set(3, 3)
  scene.background = textureBackground; // This will change the background to a texture

  return null;

}

const PlaneMesh = () => {
  const grassTexture = useLoader(TextureLoader, '/full-frame-shot-green-rug.jpg')
  grassTexture.wrapS = RepeatWrapping
  grassTexture.wrapT = RepeatWrapping
  grassTexture.repeat.set(3, 3)
  return (
    <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial map={grassTexture} />
    </mesh>
  )
}

// const ShadowLightHelper = () => {
//   const light = useRef()
//   useHelper(light, DirectionalLightHelper, 1, 'blue')
//   const shadow = useRef();
//   useHelper(shadow, CameraHelper)
//   return (
//     <directionalLight
//       ref={light}
//       position={[-5, 8, 1]} // Centered above the plane
//       target-position={[0, 0, 0]} // Pointing at the plane's center
//       castShadow
//     >
//       <orthographicCamera attach="shadow-camera" ref={shadow}
//         top={8}
//         right={8}
        
//       />
//     </directionalLight>
//   )
// }

function App() {
  return (
    <div className="App">
      
      <Canvas camera={{ position: [2, 2, 2] }} shadows>
        
        <OrbitControls 
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          zoomSpeed={0.6}
          panSpeed={0.5}
          rotateSpeed={0.4}
        />
        {/* <GizmoHelper alignment='bottom-right' margin={[80, 80]}>
          <GizmoViewport

            axisColors={['#ff0000', '#00ff00', '#0000ff']}
            labelColor={'#ffffff'}
          
          />
            
        </GizmoHelper> */}
         {/* <GizmoHelper alignment='bottom-left' margin={[80, 80]}>
         
            <GizmoViewcube />
      
        </GizmoHelper> */}
        {/* <LightWithHelper /> */}
        <axesHelper args={[5]} />
        {/* <gridHelper args={[10, 10]} /> */}

        {/* <BoxMesh /> */}
        <ambientLight intensity={2}  color={'white'}/>
        {/* <directionalLight intensity={2} position={[2, 4, 1]} castShadow/>
         */}
         {/* <ShadowLightHelper /> will work on this shadow later*/}
        <Model />
        <SphereWithTexture />
        <UpdateSceneColor />
        
            <PlaneMesh />
      
       
      </Canvas>

    </div>
  )
}

export default App
