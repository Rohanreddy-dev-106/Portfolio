import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
import RohanSign from './room/RohanSign'
import JapaneseHouse from './room/JapaneseHouse'
import { dragState } from './room/dragState'
import IntroTransition from './IntroTransition'
import ContributorsPage from './ContributorsPage'
import { getRainMuted, setRainMuted, startRain, stopRain, unlockAudio } from '../os/audio'

const COMPUTER_POSITION = [-0.8, 1.07, -3.15]
const COMPUTER_SCALE = 0.65
const TARGET = new THREE.Vector3(0, 2.1, 0)

/* Room interior the camera must never leave (while below the ceiling). */
const ROOM_BOX = { minX: -4.38, maxX: 4.38, minY: 0.12, maxY: 4.1, minZ: -3.86, maxZ: 3.88 }
const MIN_DIST = 1.0
const MAX_DIST = 12
const CEILING_Y = 4.15

const smoothstep = (a, b, x) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

/** Distance from an interior origin to the first face of an AABB along dir. */
function rayBoxExit(origin, dir, box) {
  let distance = Infinity
  let face = 'x'
  const axes = [
    ['x', box.minX, box.maxX],
    ['y', box.minY, box.maxY],
    ['z', box.minZ, box.maxZ],
  ]
  for (const [axis, lo, hi] of axes) {
    const o = origin[axis]
    const d = dir[axis]
    if (Math.abs(d) < 1e-8) continue
    const t = (d > 0 ? hi - o : lo - o) / d
    if (t > 0 && t < distance) {
      distance = t
      face = `${axis}${d > 0 ? '+' : '-'}`
    }
  }
  return { distance, face }
}

function CameraRig({ enabled, revealRef }) {
  const { camera, gl } = useThree()
  const controlsRef = useRef()
  const temp = useMemo(() => ({ dir: new THREE.Vector3() }), [])

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement)
    controls.target.copy(TARGET)
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    controls.enablePan = false
    controls.minDistance = MIN_DIST
    controls.maxDistance = MAX_DIST
    controls.minPolarAngle = Math.PI * 0.1
    controls.maxPolarAngle = Math.PI * 0.55
    controls.rotateSpeed = 0.55
    controls.zoomSpeed = 0.65
    controlsRef.current = controls
    return () => controls.dispose()
  }, [camera, gl])

  useEffect(() => {
    const controls = controlsRef.current
    if (controls) controls.enabled = enabled
  }, [enabled])

  useFrame((_, delta) => {
    const controls = controlsRef.current
    if (!controls) return
    if (dragState.chair) {
      controls.enabled = false
      return
    }
    if (enabled && !controls.enabled) controls.enabled = true
    if (!enabled) return
    const dt = Math.min(delta, 0.05)

    controls.update()

    const distance = Math.max(camera.position.distanceTo(controls.target), 0.001)
    const above = camera.position.y > CEILING_Y

    if (above) {
      /* Above the room: free 360 orbit and wide zoom, but cannot drop back
         through the ceiling from far away - zoom in first, then descend. */
      controls.maxDistance = MAX_DIST
      controls.minPolarAngle = Math.max(
        0.02,
        Math.acos(THREE.MathUtils.clamp((CEILING_Y - controls.target.y) / distance, -1, 1))
      )
    } else {
      /* Inside the room: cap the orbit radius per direction so the camera
         never passes through a wall, while a ceiling exit stays open. */
      controls.minPolarAngle = 0.02
      temp.dir.copy(camera.position).sub(controls.target).normalize()
      const exit = rayBoxExit(controls.target, temp.dir, ROOM_BOX)
      const targetMax = exit.face === 'y+' ? MAX_DIST : Math.max(MIN_DIST, exit.distance - 0.12)
      controls.maxDistance += (targetMax - controls.maxDistance) * (1 - Math.exp(-dt * 8))
    }

    revealRef.current.lift = smoothstep(3.2, 4.3, camera.position.y)
    revealRef.current.enter = revealRef.current.lift
  })

  return null
}

function SpeakerIcon({ muted }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4z" />
      {muted ? (
        <path d="m23 9-6 6M17 9l6 6" />
      ) : (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      )}
    </svg>
  )
}

export default function RetroComputerIntro({ onEnter, reduced = false }) {
  const [phase, setPhase] = useState('idle')
  const [exiting, setExiting] = useState(false)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(() => getRainMuted())
  const [drawerOpen, setDrawerOpen] = useState(false)
  const screenRef = useRef()
  const glowRef = useRef()
  const revealRef = useRef({ lift: 0, enter: 0 })

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    const startAudio = () => {
      unlockAudio()
      startRain()
      window.removeEventListener('pointerdown', startAudio)
    }
    window.addEventListener('pointerdown', startAudio)
    return () => {
      window.removeEventListener('pointerdown', startAudio)
      stopRain()
    }
  }, [])

  const enter = useCallback(() => {
    setPhase((current) => (current === 'idle' ? 'entering' : current))
  }, [])

  const finish = useCallback(() => {
    setExiting(true)
    stopRain()
    window.setTimeout(onEnter, 420)
  }, [onEnter])

  const toggleMute = useCallback(() => {
    const next = !getRainMuted()
    setRainMuted(next)
    setMuted(next)
    unlockAudio()
    startRain()
  }, [])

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
        camera={{ position: [0, 2.4, 3.7], fov: 48, near: 0.05, far: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.setClearColor('#05060a')}
      >
        <color attach="background" args={['#05060a']} />
        <fog attach="fog" args={['#05060a', 10, 24]} />

        <RoomLighting reduced={reduced} />
        <RoomArchitecture />
        <RoomFurniture drawerOpen={drawerOpen} onDrawerChange={setDrawerOpen} />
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
        <RohanSign />

        <Suspense fallback={null}>
          <JapaneseHouse revealRef={revealRef} />
        </Suspense>

        <CameraRig enabled={phase === 'idle'} revealRef={revealRef} />
        <IntroTransition
          active={phase === 'entering'}
          screenRef={screenRef}
          glowRef={glowRef}
          onDone={finish}
          duration={reduced ? 0.6 : 1.9}
        />
      </Canvas>

      <p className="retro-hint">
        drag to look around · scroll to zoom · orbit up to find the estate · click the monitor to enter
      </p>
      <button
        type="button"
        className="retro-audio"
        onClick={toggleMute}
        aria-pressed={muted}
        aria-label={muted ? 'Unmute rain sound' : 'Mute rain sound'}
        title={muted ? 'Unmute rain sound' : 'Mute rain sound'}
      >
        <SpeakerIcon muted={muted} />
      </button>
      <button type="button" className="retro-skip" onClick={finish}>
        Skip intro
      </button>

      <ContributorsPage open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  )
}
