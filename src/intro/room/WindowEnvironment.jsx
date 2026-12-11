import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { WINDOW } from './RoomArchitecture'
import { canvasTexture, createCanvas, disposeAll } from './textures'

function makeSkyTexture() {
  const [canvas, ctx] = createCanvas(1024, 512)
  const g = ctx.createLinearGradient(0, 0, 0, 512)
  g.addColorStop(0, '#070b16')
  g.addColorStop(0.55, '#141c33')
  g.addColorStop(1, '#3a2a3e')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 1024, 512)

  // moon
  const moon = ctx.createRadialGradient(760, 110, 6, 760, 110, 120)
  moon.addColorStop(0, 'rgba(240,244,255,0.95)')
  moon.addColorStop(0.2, 'rgba(190,210,255,0.5)')
  moon.addColorStop(1, 'rgba(120,150,220,0)')
  ctx.fillStyle = moon
  ctx.fillRect(0, 0, 1024, 512)
  ctx.beginPath()
  ctx.arc(760, 110, 26, 0, Math.PI * 2)
  ctx.fillStyle = '#eef2ff'
  ctx.fill()

  // distant skyline
  for (let i = 0; i < 40; i++) {
    const w = 20 + Math.random() * 46
    const x = Math.random() * 1024
    const h = 30 + Math.random() * 110
    ctx.fillStyle = `rgba(8,11,20,${0.6 + Math.random() * 0.4})`
    ctx.fillRect(x, 512 - h - 120, w, h + 120)
    for (let wy = 512 - h - 100; wy < 400; wy += 10) {
      for (let wx = x + 4; wx < x + w - 4; wx += 8) {
        if (Math.random() > 0.82) {
          ctx.fillStyle = Math.random() > 0.4 ? 'rgba(255,205,130,0.85)' : 'rgba(140,200,255,0.8)'
          ctx.fillRect(wx, wy, 3, 4)
        }
      }
    }
  }

  // haze
  const haze = ctx.createLinearGradient(0, 300, 0, 512)
  haze.addColorStop(0, 'rgba(60,50,80,0)')
  haze.addColorStop(1, 'rgba(80,60,90,0.45)')
  ctx.fillStyle = haze
  ctx.fillRect(0, 0, 1024, 512)
  return canvasTexture(canvas)
}

function makeWindowTexture() {
  const [canvas, ctx] = createCanvas(128, 256)
  ctx.fillStyle = '#0b101c'
  ctx.fillRect(0, 0, 128, 256)
  for (let y = 10; y < 250; y += 18) {
    for (let x = 8; x < 120; x += 16) {
      const lit = Math.random()
      ctx.fillStyle =
        lit > 0.82 ? 'rgba(255,204,130,0.95)' : lit > 0.68 ? 'rgba(140,190,255,0.8)' : 'rgba(20,28,44,0.9)'
      ctx.fillRect(x, y, 9, 11)
    }
  }
  return canvasTexture(canvas)
}

function makeSignTexture(chars, bgColor, fgColor) {
  const [canvas, ctx] = createCanvas(96, 320)
  ctx.fillStyle = bgColor
  ctx.fillRect(0, 0, 96, 320)
  ctx.strokeStyle = fgColor
  ctx.lineWidth = 4
  ctx.strokeRect(6, 6, 84, 308)
  ctx.fillStyle = fgColor
  ctx.font = 'bold 52px "Noto Sans JP", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ;[...chars].forEach((ch, i) => ctx.fillText(ch, 48, 54 + i * 62))
  return canvasTexture(canvas)
}

function Cable({ from, to, sag = 0.6, color = '#0b0b10' }) {
  const fromKey = from.join(',')
  const toKey = to.join(',')
  const geometry = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const mid = a.clone().lerp(b, 0.5)
    mid.y -= sag
    const curve = new THREE.CatmullRomCurve3([a, mid, b])
    return new THREE.TubeGeometry(curve, 20, 0.008, 4, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromKey, toKey, sag])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

export default function WindowEnvironment({ reduced }) {
  const skyTex = useMemo(makeSkyTexture, [])
  const windowTex = useMemo(makeWindowTexture, [])
  const signTexA = useMemo(() => makeSignTexture('ラーメン', '#3a0b0b', '#ffd9a0'), [])
  const signTexB = useMemo(() => makeSignTexture('カラオケ', '#160b3a', '#f6a6ff'), [])
  const signTexC = useMemo(() => makeSignTexture('居酒屋', '#3a2406', '#ffd27a'), [])

  const buildingMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: windowTex, color: '#8a97b8', roughness: 0.9, metalness: 0.1 }),
    [windowTex]
  )
  const streetMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#0a0c14', roughness: 0.25, metalness: 0.7 }),
    []
  )
  const poleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#191a20', roughness: 0.8, metalness: 0.2 }),
    []
  )

  useEffect(
    () => () => disposeAll(skyTex, windowTex, signTexA, signTexB, signTexC, buildingMat, streetMat, poleMat),
    [skyTex, windowTex, signTexA, signTexB, signTexC, buildingMat, streetMat, poleMat]
  )

  /* rain */
  const RAIN = 420
  const rain = useMemo(() => {
    const positions = new Float32Array(RAIN * 6)
    const speeds = new Float32Array(RAIN)
    for (let i = 0; i < RAIN; i++) {
      const x = WINDOW.x0 - 2 + Math.random() * (WINDOW.x1 - WINDOW.x0 + 4)
      const y = Math.random() * 7
      const z = -4.3 - Math.random() * 3.4
      positions[i * 6] = x
      positions[i * 6 + 1] = y
      positions[i * 6 + 2] = z
      positions[i * 6 + 3] = x
      positions[i * 6 + 4] = y - 0.32
      positions[i * 6 + 5] = z
      speeds[i] = 4 + Math.random() * 5
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return { positions, speeds, geometry }
  }, [])
  useEffect(() => () => rain.geometry.dispose(), [rain])
  const rainMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#a8c4e8', transparent: true, opacity: 0.32 }),
    []
  )
  useEffect(() => () => rainMat.dispose(), [rainMat])
  useFrame((_, delta) => {
    if (reduced) return
    const pos = rain.geometry.attributes.position
    if (!pos) return
    for (let i = 0; i < RAIN; i++) {
      let y = pos.getY(i * 2) - rain.speeds[i] * delta
      if (y < -1.6) y = 6.5
      pos.setY(i * 2, y)
      pos.setY(i * 2 + 1, y - 0.32)
    }
    pos.needsUpdate = true
  })

  /* city lights */
  const lightsGeo = useMemo(() => {
    const count = 140
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = -4 + Math.random() * 14
      arr[i * 3 + 1] = -0.5 + Math.random() * 3.6
      arr[i * 3 + 2] = -5.4 - Math.random() * 3.4
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return g
  }, [])
  useEffect(() => () => lightsGeo.dispose(), [lightsGeo])

  return (
    <group>
      {/* sky backdrop */}
      <mesh position={[2, 2.4, -9.5]}>
        <planeGeometry args={[20, 10]} />
        <meshBasicMaterial map={skyTex} />
      </mesh>

      {/* street */}
      <mesh position={[2, -1.6, -7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={streetMat}>
        <planeGeometry args={[18, 10]} />
      </mesh>

      {/* buildings */}
      {[
        { x: -3.4, h: 4.6, z: -6.2, w: 2.4 },
        { x: -0.6, h: 3.4, z: -7.2, w: 2.2 },
        { x: 2.2, h: 5.2, z: -6.8, w: 2.6 },
        { x: 5.4, h: 3.8, z: -6.4, w: 2.4 },
        { x: 8.0, h: 4.8, z: -7.6, w: 2.8 },
      ].map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2 - 1.6, b.z]} material={buildingMat}>
          <boxGeometry args={[b.w, b.h, 2]} />
        </mesh>
      ))}

      {/* rooftop water tank + railing silhouettes */}
      <mesh position={[2.4, 3.9, -6.6]}>
        <cylinderGeometry args={[0.4, 0.4, 0.7, 12]} />
        <meshStandardMaterial color="#10131c" roughness={0.9} />
      </mesh>
      <mesh position={[-0.4, 2.1, -6.1]}>
        <boxGeometry args={[2.2, 0.1, 0.9]} />
        <meshStandardMaterial color="#0d1018" roughness={0.9} />
      </mesh>

      {/* neon signboards */}
      {[
        { tex: signTexA, pos: [1.25, 2.15, -5.1], color: '#ffd9a0' },
        { tex: signTexB, pos: [2.9, 2.5, -5.15], color: '#f6a6ff' },
        { tex: signTexC, pos: [4.3, 1.95, -5.2], color: '#ffd27a' },
      ].map((s, i) => (
        <group key={i} position={s.pos}>
          <mesh>
            <planeGeometry args={[0.38, 1.26]} />
            <meshBasicMaterial map={s.tex} toneMapped={false} />
          </mesh>
          <pointLight color={s.color} intensity={1.6} distance={2.4} decay={2} position={[0, 0, 0.5]} />
        </group>
      ))}

      {/* utility pole + wires */}
      <mesh position={[3.45, 1.8, -5.6]} material={poleMat}>
        <cylinderGeometry args={[0.055, 0.07, 6.8, 8]} />
      </mesh>
      {[3.1, 3.7].map((y) => (
        <mesh key={y} position={[3.45, y, -5.6]} material={poleMat}>
          <boxGeometry args={[0.9, 0.05, 0.05]} />
        </mesh>
      ))}
      <Cable from={[3.2, 3.75, -5.6]} to={[8.6, 3.4, -7.2]} sag={0.5} />
      <Cable from={[3.7, 3.75, -5.6]} to={[-1.6, 3.3, -6.4]} sag={0.7} />
      <Cable from={[3.2, 3.1, -5.6]} to={[8.4, 3.0, -7.0]} sag={0.4} />

      {/* city lights */}
      <points geometry={lightsGeo}>
        <pointsMaterial size={0.05} color="#ffcf8a" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>

      {/* rain */}
      <lineSegments geometry={rain.geometry} material={rainMat} />
    </group>
  )
}
