import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const { clamp, smoothstep, degToRad } = THREE.MathUtils

// centre of the open screen, and the direction it faces
const screen = new THREE.Vector3(0, 1.126, -1.099)
const normal = new THREE.Vector3(0, 0.149, 0.989)
const home = new THREE.Vector3(0, 0.8, 0)
const orbitPos = new THREE.Vector3()
const endPos = new THREE.Vector3()
const target = new THREE.Vector3()

export default function CameraRig({ progress }) {
  useFrame(({ camera, size }) => {
    const p = progress.current
    const orbit = clamp((p - 0.1) / 0.65, 0, 1)
    const dive = smoothstep(p, 0.75, 0.95)
    const aspect = size.width / size.height

    // stand further back on narrow phone screens
    const radius = Math.max(7, 5 / aspect)
    const angle = orbit * Math.PI * 2
    orbitPos.set(Math.sin(angle) * radius, 2.5, Math.cos(angle) * radius)

    // distance at which the screen covers the whole window
    const t = Math.tan(degToRad(camera.fov / 2))
    const distance = Math.min(0.9 / t, 1.4 / (t * aspect)) * 0.95
    endPos.copy(screen).addScaledVector(normal, distance)

    camera.position.lerpVectors(orbitPos, endPos, dive)
    target.lerpVectors(home, screen, dive)
    camera.lookAt(target)
  })
  return null
}