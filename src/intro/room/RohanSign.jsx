import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { canvasTexture, createCanvas } from './textures'

/*
 * Retro red "ローハン" (Rohan) sign, hung from the ceiling above the monitor.
 * The katakana is baked into an emissive texture (the extruded-text font has
 * no Japanese glyphs) and the glow slowly pulses bright and dim.
 */
function bannerTexture() {
  /* Draw tiny, then upscale with nearest-neighbour for chunky pixel art. */
  const LOW_W = 128
  const LOW_H = 40
  const [low, lctx] = createCanvas(LOW_W, LOW_H)

  lctx.fillStyle = '#0b0506'
  lctx.fillRect(0, 0, LOW_W, LOW_H)

  // pixel border
  lctx.fillStyle = '#4a0d12'
  lctx.fillRect(1, 1, LOW_W - 2, 1)
  lctx.fillRect(1, LOW_H - 2, LOW_W - 2, 1)
  lctx.fillRect(1, 1, 1, LOW_H - 2)
  lctx.fillRect(LOW_W - 2, 1, 1, LOW_H - 2)

  // dithered inner glow
  for (let x = 4; x < LOW_W - 4; x += 2) {
    lctx.fillStyle = 'rgba(255, 42, 54, 0.28)'
    lctx.fillRect(x, 3, 1, 1)
    lctx.fillRect(x, LOW_H - 4, 1, 1)
  }
  for (let y = 5; y < LOW_H - 5; y += 2) {
    lctx.fillStyle = 'rgba(255, 42, 54, 0.18)'
    lctx.fillRect(3, y, 1, 1)
    lctx.fillRect(LOW_W - 4, y, 1, 1)
  }

  // katakana, layered like an old arcade marquee
  lctx.font = 'bold 26px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif'
  lctx.textAlign = 'center'
  lctx.textBaseline = 'middle'
  const cx = LOW_W / 2
  const cy = LOW_H / 2 + 1
  lctx.fillStyle = '#4a070c'
  lctx.fillText('ローハン', cx + 1, cy + 1)
  lctx.fillStyle = '#e01c28'
  lctx.fillText('ローハン', cx, cy)
  lctx.globalAlpha = 0.65
  lctx.fillStyle = '#ff9aa0'
  lctx.fillText('ローハン', cx - 1, cy - 1)
  lctx.globalAlpha = 1

  // tiny pixel sparkles
  ;[
    [10, 8],
    [118, 10],
    [12, 31],
    [116, 30],
    [30, 5],
    [98, 35],
  ].forEach(([x, y], i) => {
    lctx.fillStyle = i % 2 ? '#ff6b72' : '#ffc9cc'
    lctx.fillRect(x, y, 1, 1)
    lctx.fillStyle = 'rgba(255, 107, 114, 0.35)'
    lctx.fillRect(x - 1, y, 3, 1)
    lctx.fillRect(x, y - 1, 1, 3)
  })

  const [canvas, ctx] = createCanvas(1024, 320)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(low, 0, 0, 1024, 320)
  return canvasTexture(canvas)
}

export default function RohanSign({ position = [-0.9, 3.6, -3.78] }) {
  const lightRef = useRef()

  const tex = useMemo(bannerTexture, [])
  const boardMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#141216', roughness: 0.5, metalness: 0.6 }),
    []
  )
  const glowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex,
        emissive: '#ffffff',
        emissiveMap: tex,
        emissiveIntensity: 1.8,
        roughness: 0.55,
        metalness: 0.1,
      }),
    [tex]
  )
  const metalMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2a2a2e', roughness: 0.4, metalness: 0.8 }),
    []
  )
  useEffect(
    () => () => {
      tex.dispose()
      boardMat.dispose()
      glowMat.dispose()
      metalMat.dispose()
    },
    [tex, boardMat, glowMat, metalMat]
  )

  useFrame(({ clock }) => {
    const pulse = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 1.3)
    const eased = pulse * pulse * (3 - 2 * pulse)
    glowMat.emissiveIntensity = 1.1 + eased * 1.5
    if (lightRef.current) lightRef.current.intensity = 0.5 + eased * 1.6
  })

  return (
    <group position={position}>
      {/* backing board + frame */}
      <mesh material={boardMat}>
        <boxGeometry args={[2.15, 0.7, 0.06]} />
      </mesh>
      {[0.36, -0.36].map((y) => (
        <mesh key={y} position={[0, y, 0.01]} material={metalMat}>
          <boxGeometry args={[2.23, 0.05, 0.07]} />
        </mesh>
      ))}
      {[-1.09, 1.09].map((x) => (
        <mesh key={x} position={[x, 0, 0.01]} material={metalMat}>
          <boxGeometry args={[0.05, 0.77, 0.07]} />
        </mesh>
      ))}
      {/* corner bolts */}
      {[
        [-1.09, 0.36],
        [1.09, 0.36],
        [-1.09, -0.36],
        [1.09, -0.36],
      ].map(([x, y]) => (
        <mesh key={`${x}${y}`} position={[x, y, 0.05]} rotation={[Math.PI / 2, 0, 0]} material={metalMat}>
          <cylinderGeometry args={[0.028, 0.028, 0.03, 8]} />
        </mesh>
      ))}

      {/* glowing katakana banner */}
      <mesh position={[0, 0, 0.035]} material={glowMat}>
        <planeGeometry args={[2.0, 0.625]} />
      </mesh>

      {/* hanging rods to the ceiling */}
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} position={[x, 0.475, 0]} material={metalMat}>
          <cylinderGeometry args={[0.012, 0.012, 0.25, 6]} />
        </mesh>
      ))}

      {/* red glow */}
      <pointLight ref={lightRef} position={[0, 0, 0.6]} intensity={1.4} distance={3.5} decay={2} color="#ff2436" />
    </group>
  )
}
