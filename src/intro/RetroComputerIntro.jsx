import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import RetroComputerModel from './RetroComputerModel'
import RoomArchitecture from './room/RoomArchitecture'
import RoomFurniture from './room/RoomFurniture'
import RoomDecor from './room/RoomDecor'
import AnimePosters from './room/AnimePosters'
import WindowEnvironment from './room/WindowEnvironment'
import RoomLighting from './room/RoomLighting'
import DesktopTower from './room/DesktopTower'
import IntroTransition from './IntroTransition'

const COMPUTER_POSITION = [-0.8, 1.07, -3.15]
const COMPUTER_SCALE = 0.65

function OrbitRig({ enabled }) {
  const { camera, gl } = useThree()
  const controlsRef = useRef()

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement)
    controls.target.set(-0.1, 1.25, -2.7)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.enablePan = false
    controls.minDistance = 2.0
    controls.maxDistance = 8.0
    controls.minPolarAngle = Math.PI * 0.15
    controls.maxPolarAngle = Math.PI * 0.55
    controls.minAzimuthAngle = -Math.PI * 0.7
    controls.maxAzimuthAngle = Math.PI * 0.7
    controls.rotateSpeed = 0.55
    controls.zoomSpeed = 0.65
    controlsRef.current = controls
    return () => controls.dispose()
  }, [camera, gl])

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.enabled = enabled
  }, [enabled])

  useFrame(() => {
    const controls = controlsRef.current
    if (!controls?.enabled) return
    controls.update()
    const p = camera.position
    p.x = THREE.MathUtils.clamp(p.x, -4.3, 4.3)
    p.y = THREE.MathUtils.clamp(p.y, 0.5, 4.0)
    p.z = THREE.MathUtils.clamp(p.z, -3.5, 5.0)
  })

  return null
}

export default function RetroComputerIntro({ onEnter, reduced = false }) {
  const [phase, setPhase] = useState('idle')
  const [exiting, setExiting] = useState(false)
  const [paused, setPaused] = useState(false)
  const screenRef = useRef()
  const glowRef = useRef()

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const enter = useCallback(() => {
    setPhase((current) => (current === 'idle' ? 'entering' : current))
  }, [])

  const finish = useCallback(() => {
    setExiting(true)
    window.setTimeout(onEnter, 420)
  }, [onEnter])

  const dpr = useMemo(
    () => (window.matchMedia('(max-width: 700px)').matches ? [1, 1.25] : [1, 1.5]),
    []
  )

  return (
    <div className={`retro-overlay${exiting ? ' exit' : ''}`} data-phase={phase}>
      <Canvas
        shadows
        dpr={dpr}
        frameloop={paused ? 'never' : 'always'}
        camera={{ position: [1.4, 1.95, 4.5], fov: 48, near: 0.05, far: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor('#05060a')}
      >
        <color attach="background" args={['#05060a']} />
        <fog attach="fog" args={['#05060a', 10, 24]} />

        <RoomLighting reduced={reduced} />
        <RoomArchitecture />
        <RoomFurniture />
        <RoomDecor />
        <AnimePosters />
        <WindowEnvironment reduced={reduced} />

        <group position={COMPUTER_POSITION} scale={COMPUTER_SCALE}>
          <RetroComputerModel
            screenRef={screenRef}
            glowRef={glowRef}
            onScreenClick={enter}
            reduced={reduced}
          />
        </group>

        <DesktopTower position={[1.55, 0, -3.35]} rotation={[0, -0.12, 0]} />

        <OrbitRig enabled={phase === 'idle'} />
        <IntroTransition
          active={phase === 'entering'}
          screenRef={screenRef}
          glowRef={glowRef}
          onDone={finish}
          duration={reduced ? 0.6 : 1.9}
        />
      </Canvas>

      <p className="retro-hint">drag to look around · scroll to zoom · click the monitor to enter</p>
      <button type="button" className="retro-skip" onClick={onEnter}>
        Skip intro
      </button>
    </div>
  )
}
