import { useLayoutEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Laptop from './Laptop'
import Space from './Space'
import CameraRig from './CameraRig'
import { projects } from './data'

gsap.registerPlugin(ScrollTrigger)

const captions = [
  'Hi, I am Jayant',
  'I build apps and websites',
  'These are my tools',
  'Come see my work',
]

export default function App() {
  const hero = useRef()
  const caption = useRef()
  const fade = useRef()
  const progress = useRef(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(progress, {
        current: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: hero.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
        onUpdate: () => {
          const p = progress.current
          const i = Math.min(3, Math.floor(p / 0.19))
          caption.current.textContent = captions[i]
          caption.current.style.opacity = p < 0.75 ? 1 : 0
          fade.current.style.opacity = gsap.utils.clamp(0, 1, (p - 0.93) / 0.05)
        },
      })
    })
    return () => ctx.revert()
  }, [])

  const skip = () => document.getElementById('content').scrollIntoView()

  return (
    <main>
      <section ref={hero} className="hero">
        <div className="stage">
          <Canvas camera={{ position: [0, 2.5, 7], fov: 45 }}>
            <ambientLight intensity={1} />
            <directionalLight position={[5, 5, 5]} intensity={2} />
            <Space />
            <Laptop progress={progress} />
            <CameraRig progress={progress} />
          </Canvas>
          <h1 ref={caption} className="caption">{captions[0]}</h1>
          <div ref={fade} className="fade" />
          <button className="skip" onClick={skip}>Skip intro</button>
        </div>
      </section>
      <div id="content">
        <section>
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <a key={p.name} href={p.link} className="card">
                <span className="planet" />
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <small>{p.stack}</small>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}