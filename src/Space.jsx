import { Stars } from '@react-three/drei'

export default function Space() {
  return (
    <>
      <color attach="background" args={['#070B1F']} />
      <Stars radius={60} depth={40} count={4000} factor={4} fade />
    </>
  )
}