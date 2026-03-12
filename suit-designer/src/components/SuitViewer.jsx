import { Canvas } from "@react-three/fiber"
import { OrbitControls, useGLTF, Center } from "@react-three/drei"
import { useEffect } from "react"
import * as THREE from "three"

function SuitModel({ color, pantColor, socksColor, hatColor, glassColor, skinColor, shoeColor, showJacket, showPant, texture }) {

  const { scene } = useGLTF("/models/suit.glb")

  useEffect(() => {

    const loader = new THREE.TextureLoader()

    scene.traverse((child) => {

      if (child.isMesh) {

       const name = child.name.toLowerCase()

if (name.includes("pant")) child.visible = showPant

if (name.includes("jacket") || name.includes("suit"))
  child.visible = showJacket
        
        let meshColor = skinColor || color

        if (child.name.toLowerCase().includes("jacket") || child.name.toLowerCase().includes("suit")) {
          meshColor = color
        } else if (child.name.toLowerCase().includes("pant")) {
          meshColor = pantColor || color
        } else if (child.name.toLowerCase().includes("sock")) {
          meshColor = socksColor || color
        } else if (child.name.toLowerCase().includes("hat")) {
          meshColor = hatColor || color
        } else if (child.name.toLowerCase().includes("glass")) {
          meshColor = glassColor || color
        } else if (child.name.toLowerCase().includes("shoe")) {
          meshColor = shoeColor || color
        }

        // Ensure material has proper properties
        child.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(meshColor),
          metalness: 0.1,
          roughness: 0.8
        })

        if (texture) {

          const fabric = loader.load(texture)

          fabric.wrapS = THREE.RepeatWrapping
          fabric.wrapT = THREE.RepeatWrapping
          fabric.repeat.set(2, 2)
          fabric.colorSpace = THREE.SRGBColorSpace

          child.material.map = fabric
          child.material.color = new THREE.Color(meshColor)
        }

        child.material.needsUpdate = true
      }

    })

  }, [color, pantColor, socksColor, hatColor, glassColor, skinColor, shoeColor, showJacket, showPant, texture, scene])

  return <Center><primitive object={scene} scale={0.75} /></Center>

}

export default function SuitViewer({ color, pantColor, socksColor, hatColor, glassColor, skinColor, shoeColor, showJacket, showPant,texture }){
  return (

    <div className="w-full h-full">

      <Canvas
      style={{ width: "100%", height: "100%" }}
      camera={{ position: [0, 0.4, 1.8], fov: 50 }}
      >
      <ambientLight intensity={1.2}/>
      <directionalLight position={[3,5,2]} intensity={2}/>
        <hemisphereLight intensity={1.5} groundColor="black" />

        <SuitModel color={color} pantColor={pantColor} socksColor={socksColor} hatColor={hatColor} glassColor={glassColor} skinColor={skinColor} shoeColor={shoeColor} showJacket={showJacket} showPant={showPant} texture={texture} />

        <OrbitControls
  enableDamping
  dampingFactor={0.08}
  rotateSpeed={0.7}
  zoomSpeed={0.6}
  minDistance={1.5}
  maxDistance={5}
/>

      </Canvas>

    </div>

  )

}