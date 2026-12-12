import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function RoomLighting({ reduced }) {
  const screenLight = useRef()
  const lampLight = useRef()
  const dustRef = useRef()

  const dustGeometry = useMemo(() => {
    const count = 220
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = -4 + Math.random() * 8
      arr[i * 3 + 1] = 0.4 + Math.random() * 3.4
      arr[i * 3 + 2] = -3.6 + Math.random() * 7
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return g
  }, [])
  useEffect(() => () => dustGeometry.dispose(), [dustGeometry])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (!reduced) {
      if (screenLight.current) {
        screenLight.current.intensity = 2.6 + Math.sin(t * 7) * 0.2 + Math.sin(t * 23.7) * 0.1
      }
      if (lampLight.current) {
        lampLight.current.intensity = 10 + Math.sin(t * 1.7) * 0.25
      }
      if (dustRef.current) {
        dustRef.current.rotation.y = t * 0.012
        dustRef.current.position.y = Math.sin(t * 0.2) * 0.08
      }
    }
  })

  return (
    <>
      <ambientLight intensity={0.3} color="#c9b6a8" />
      <hemisphereLight args={['#2a3550', '#2a1c12', 0.25]} />

      {/* moonlight through the window */}
      <directionalLight
        position={[3.5, 5.5, -3.2]}
        intensity={0.85}
        color="#7fa8ff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />

      {/* warm desk lamp - aligned with the bulb */}
      <pointLight ref={lampLight} position={[0.76, 1.34, -3.66]} intensity={6} distance={6} decay={2} color="#ffb45e" />
      {/* second paper lantern */}
      <pointLight position={[3.25, 2.9, -3.35]} intensity={1.8} distance={4} decay={2} color="#ff9a4a" />

      {/* paper lantern */}
      <pointLight position={[2.0, 2.8, -3.3]} intensity={2.4} distance={5} decay={2} color="#ff9a4a" />
      {/* CRT glow */}
      <pointLight ref={screenLight} position={[-0.8, 2.3, -2.35]} intensity={2.6} distance={6} decay={2} color="#5f9fff" />

      {/* dust in the light */}
      <points ref={dustRef} geometry={dustGeometry}>
        <pointsMaterial
          size={0.014}
          color="#ffd9a8"
          transparent
          opacity={0.4}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </>
  )
}
