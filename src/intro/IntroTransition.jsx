import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

export default function IntroTransition({ active, screenRef, glowRef, onDone, duration = 1.7 }) {
  const { camera } = useThree()
  const state = useRef({
    start: null,
    from: new THREE.Vector3(),
    to: new THREE.Vector3(),
    look: new THREE.Vector3(),
    done: false,
  })

  useFrame(({ clock }) => {
    if (!active || !screenRef.current) return
    const s = state.current
    if (s.done) return

    if (s.start === null) {
      s.start = clock.elapsedTime
      s.from.copy(camera.position)
      const world = new THREE.Vector3()
      screenRef.current.getWorldPosition(world)
      const quaternion = new THREE.Quaternion()
      screenRef.current.getWorldQuaternion(quaternion)
      const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(quaternion)
      s.look.copy(world)
      s.to.copy(world).addScaledVector(normal, 0.5)
    }

    const t = Math.min(1, (clock.elapsedTime - s.start) / duration)
    const k = easeInOutCubic(t)
    camera.position.lerpVectors(s.from, s.to, k)
    camera.lookAt(s.look)

    if (glowRef.current) {
      glowRef.current.material.opacity = Math.min(1, t * 1.8) * 0.85
    }

    if (t >= 1) {
      s.done = true
      onDone?.()
    }
  })

  return null
}
