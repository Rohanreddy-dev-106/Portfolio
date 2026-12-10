import { useEffect, useMemo, useRef } from 'react'
import { Canvas, extend, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

extend({ RoundedBoxGeometry })

const SCREEN_W = 640
const SCREEN_H = 480

function drawScreen(ctx, elapsed) {
  const t = elapsed
  ctx.fillStyle = '#02030a'
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H)

  const glow = ctx.createRadialGradient(320, 250, 30, 320, 250, 360)
  glow.addColorStop(0, 'rgba(24, 78, 180, 0.35)')
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H)

  // BIOS-style lines fade out after the first moments.
  if (t < 1.15) {
    const alpha = Math.min(1, 1.15 - t) * 0.9
    ctx.fillStyle = `rgba(190, 210, 235, ${alpha})`
    ctx.font = '15px "Lucida Console", monospace'
    const lines = [
      'ROHAN XP BIOS v1.4   Portfolio Edition',
      'CPU: Human Curiosity @ 3.0 GHz',
      'Memory test ............ 262144K OK',
      'Detecting IDE drives ...  C: PORTFOLIO',
      'Loading ROHANXP.SYS',
    ]
    lines.forEach((line, index) => {
      if (t > index * 0.16) ctx.fillText(line, 42, 64 + index * 24)
    })
    return
  }

  // Classic XP-style loading screen.
  const fade = Math.min(1, (t - 1.15) / 0.35)
  ctx.globalAlpha = fade
  ctx.textAlign = 'center'

  ctx.fillStyle = 'rgba(230, 238, 250, 0.9)'
  ctx.font = '15px "Trebuchet MS", Tahoma, sans-serif'
  ctx.fillText('Microsoft', 320, 178)

  const windowsFont = '400 42px "Trebuchet MS", Tahoma, sans-serif'
  const xpFont = 'italic 700 38px "Trebuchet MS", Tahoma, sans-serif'
  ctx.font = windowsFont
  const windowsWidth = ctx.measureText('Windows ').width
  ctx.font = xpFont
  const xpWidth = ctx.measureText('XP').width
  const lockupX = 320 - (windowsWidth + xpWidth) / 2

  ctx.textAlign = 'left'
  ctx.fillStyle = '#ffffff'
  ctx.font = windowsFont
  ctx.fillText('Windows ', lockupX, 216)
  ctx.fillStyle = '#ff9c1a'
  ctx.fillText('XP', lockupX + windowsWidth, 216)

  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(224, 232, 244, 0.88)'
  ctx.font = '13px Tahoma, sans-serif'
  ctx.fillText('Professional', 320, 240)

  // Loading track with three scrolling chunks.
  const trackX = 220
  const trackY = 276
  const trackW = 200
  ctx.strokeStyle = 'rgba(160, 180, 210, 0.65)'
  ctx.lineWidth = 1
  ctx.strokeRect(trackX, trackY, trackW, 13)
  const offset = ((t - 1.15) * 95) % 150
  for (let index = 0; index < 3; index += 1) {
    const x = trackX + 3 + ((offset + index * 26) % (trackW - 22))
    const gradient = ctx.createLinearGradient(0, trackY + 2, 0, trackY + 11)
    gradient.addColorStop(0, '#8fd0ff')
    gradient.addColorStop(0.55, '#2c74e0')
    gradient.addColorStop(1, '#0b3da0')
    ctx.fillStyle = gradient
    ctx.fillRect(x, trackY + 3, 16, 7)
  }

  ctx.fillStyle = 'rgba(150, 168, 195, 0.5)'
  ctx.font = '10px Tahoma, sans-serif'
  ctx.fillText('Copyright © 2026 Sai Rohan Reddy', 320, 420)

  ctx.globalAlpha = 1

  // Scanlines + subtle flicker.
  const flicker = 0.05 + Math.sin(t * 34) * 0.012
  ctx.fillStyle = `rgba(0, 0, 0, ${0.18 + flicker})`
  for (let y = 0; y < SCREEN_H; y += 3) {
    ctx.fillRect(0, y, SCREEN_W, 1)
  }
}

function Monitor() {
  const group = useRef()
  const screenRef = useRef()
  const ledRef = useRef()
  const lastDraw = useRef(-1)

  const { canvas, texture } = useMemo(() => {
    const node = document.createElement('canvas')
    node.width = SCREEN_W
    node.height = SCREEN_H
    const tex = new THREE.CanvasTexture(node)
    tex.colorSpace = THREE.SRGBColorSpace
    return { canvas: node, texture: tex }
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  useFrame(({ clock, pointer }) => {
    const elapsed = clock.getElapsedTime()

    if (elapsed - lastDraw.current > 0.09) {
      lastDraw.current = elapsed
      const ctx = canvas.getContext('2d')
      drawScreen(ctx, elapsed)
      texture.needsUpdate = true
    }

    if (group.current) {
      const sway = Math.sin(elapsed * 0.5) * 0.012
      group.current.rotation.y = sway + pointer.x * 0.035
      group.current.rotation.x = -pointer.y * 0.02
    }
    if (screenRef.current) {
      const flicker = 0.92 + Math.sin(elapsed * 47) * 0.035 + Math.sin(elapsed * 13) * 0.02
      screenRef.current.material.opacity = Math.min(1, elapsed * 1.4) * flicker
    }
    if (ledRef.current) {
      ledRef.current.material.color.set(elapsed > 0.35 ? '#5aff6a' : '#ff5a3c')
      ledRef.current.material.emissiveIntensity = 1.4 + Math.sin(elapsed * 5) * 0.35
    }
  })

  return (
    <group ref={group} position={[0, -0.18, 0]}>
      {/* CRT body */}
      <mesh position={[0, 0.2, 0]} castShadow={false}>
        <roundedBoxGeometry args={[3.5, 2.75, 0.5, 6, 0.16]} />
        <meshStandardMaterial color="#d6d1c2" roughness={0.55} metalness={0.12} />
      </mesh>
      {/* inset bezel */}
      <mesh position={[0, 0.26, 0.29]}>
        <roundedBoxGeometry args={[3.06, 2.28, 0.16, 5, 0.1]} />
        <meshStandardMaterial color="#3a3934" roughness={0.5} metalness={0.25} />
      </mesh>
      {/* screen */}
      <mesh ref={screenRef} position={[0, 0.27, 0.39]}>
        <planeGeometry args={[2.72, 1.98]} />
        <meshBasicMaterial map={texture} transparent opacity={0} toneMapped={false} />
      </mesh>
      {/* screen glow */}
      <pointLight position={[0, 0.3, 1.45]} color="#3f7fe8" intensity={5.5} distance={5} decay={2} />
      {/* power button + LED */}
      <mesh position={[1.32, -0.78, 0.29]}>
        <cylinderGeometry args={[0.075, 0.075, 0.04, 20]} />
        <meshStandardMaterial color="#b8b2a2" roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh ref={ledRef} position={[1.5, -0.78, 0.29]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#ff5a3c" emissive="#ff5a3c" emissiveIntensity={1.4} />
      </mesh>
      {/* stand */}
      <mesh position={[0, -1.24, -0.05]}>
        <cylinderGeometry args={[0.42, 0.55, 0.55, 24]} />
        <meshStandardMaterial color="#c9c4b5" roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, -1.55, 0.02]}>
        <roundedBoxGeometry args={[1.6, 0.16, 0.9, 4, 0.06]} />
        <meshStandardMaterial color="#cfcabb" roughness={0.55} metalness={0.1} />
      </mesh>
    </group>
  )
}

function Desk() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.62, 0]}>
        <planeGeometry args={[24, 12]} />
        <meshStandardMaterial color="#141821" roughness={0.42} metalness={0.35} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.615, 0]}>
        <planeGeometry args={[24, 12]} />
        <meshStandardMaterial color="#1b2130" roughness={0.35} metalness={0.3} transparent opacity={0.35} />
      </mesh>
    </>
  )
}

function CameraRig() {
  useFrame(({ camera, clock, pointer }) => {
    const elapsed = clock.getElapsedTime()
    const progress = Math.min(1, elapsed / 2.6)
    const eased = 1 - Math.pow(1 - progress, 3)
    camera.position.x = THREE.MathUtils.lerp(0.45, 0, eased) + pointer.x * 0.06
    camera.position.y = THREE.MathUtils.lerp(1.35, 0.72, eased) - pointer.y * 0.04
    camera.position.z = THREE.MathUtils.lerp(5.9, 3.45, eased)
    camera.lookAt(0, -0.12, 0)
  })
  return null
}

export default function BootScene() {
  return (
    <Canvas
      camera={{ position: [0.45, 1.35, 5.9], fov: 38, near: 0.1, far: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#030409')
      }}
    >
      <color attach="background" args={['#030409']} />
      <fog attach="fog" args={['#030409', 7, 16]} />
      <ambientLight intensity={0.32} />
      <directionalLight position={[4, 5, 4]} intensity={0.75} color="#dfe8ff" />
      <directionalLight position={[-5, 2, -3]} intensity={0.3} color="#4f7fe8" />
      <Desk />
      <Monitor />
      <CameraRig />
    </Canvas>
  )
}
