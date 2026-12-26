import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Laptop({ progress }) {
  const lid = useRef()

  useFrame(() => {
    const p = progress ? progress.current : 1
    const open = THREE.MathUtils.smoothstep(p, 0, 0.1)
    // PI / 2 is closed, -0.15 is open and tilted back
    lid.current.rotation.x = THREE.MathUtils.lerp(Math.PI / 2, -0.15, open)
  })

  return (
    <group>
      <mesh>
        <boxGeometry args={[3, 0.15, 2]} />
        <meshStandardMaterial color="#8a90a8" />
      </mesh>
      <group ref={lid} position={[0, 0.13, -1]}>
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[3, 2, 0.1]} />
          <meshStandardMaterial color="#8a90a8" />
        </mesh>
        <mesh position={[0, 1, 0.051]}>
          <planeGeometry args={[2.8, 1.8]} />
          <meshBasicMaterial color="#131C45" toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}