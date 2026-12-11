import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const W = 640
const H = 480
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace'
const SANS = 'Tahoma, "DejaVu Sans", Verdana, sans-serif'

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawBoot(ctx, t) {
  ctx.fillStyle = '#04050a'
  ctx.fillRect(0, 0, W, H)
  ctx.font = `15px ${MONO}`
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  const lines = [
    'RETROTEK BIOS v2.07  (C) 1998 Retro Systems',
    '',
    'CPU  : Human Curiosity 300MHz',
    'Memory test : 131072K OK',
    'Detecting IDE drives ...',
    '  Primary Master  : ROHAN_HDD',
    '  Primary Slave   : CD-ROM',
    '',
    'Loading ROHAN.SYS ...',
  ]
  lines.forEach((line, i) => {
    const shown = Math.floor((t * 7 - i) * 6)
    if (shown <= 0) return
    ctx.fillStyle = i === 0 ? '#9fd4ff' : '#c8d6e5'
    ctx.fillText(line.slice(0, shown), 36, 56 + i * 24)
  })
  if (Math.floor(t * 3) % 2 === 0) {
    ctx.fillStyle = '#c8d6e5'
    ctx.fillRect(36, 56 + lines.length * 24, 10, 16)
  }
}

function drawIcon(ctx, x, y, label, kind) {
  const s = 32
  if (kind === 'folder') {
    ctx.fillStyle = '#f6c945'
    ctx.fillRect(x + 2, y + 9, s - 4, 19)
    ctx.fillStyle = '#ffe38a'
    ctx.fillRect(x + 2, y + 5, 14, 7)
    ctx.fillStyle = 'rgba(120,80,0,.25)'
    ctx.fillRect(x + 2, y + 14, s - 4, 2)
  } else if (kind === 'computer') {
    ctx.fillStyle = '#d8d4c4'
    ctx.fillRect(x + 3, y + 4, s - 6, 18)
    ctx.fillStyle = '#3f7fe8'
    ctx.fillRect(x + 6, y + 7, s - 12, 12)
    ctx.fillStyle = '#b8b4a4'
    ctx.fillRect(x + 8, y + 22, s - 16, 4)
  } else if (kind === 'doc') {
    ctx.fillStyle = '#f2f2f2'
    ctx.fillRect(x + 7, y + 3, 18, 24)
    ctx.fillStyle = '#7aa7e8'
    ctx.fillRect(x + 10, y + 9, 12, 2)
    ctx.fillRect(x + 10, y + 14, 12, 2)
    ctx.fillRect(x + 10, y + 19, 8, 2)
  } else if (kind === 'trash') {
    ctx.fillStyle = '#cfd6e2'
    ctx.fillRect(x + 8, y + 8, 16, 20)
    ctx.fillStyle = '#9aa4b5'
    ctx.fillRect(x + 6, y + 5, 20, 4)
    ctx.fillStyle = '#7c8698'
    ctx.fillRect(x + 12, y + 12, 2, 12)
    ctx.fillRect(x + 18, y + 12, 2, 12)
  } else {
    ctx.fillStyle = '#f2f2f2'
    ctx.fillRect(x + 3, y + 9, 26, 16)
    ctx.strokeStyle = '#9aa4b5'
    ctx.strokeRect(x + 3.5, y + 9.5, 25, 15)
    ctx.beginPath()
    ctx.moveTo(x + 3, y + 9)
    ctx.lineTo(x + 16, y + 19)
    ctx.lineTo(x + 29, y + 9)
    ctx.stroke()
  }
  ctx.font = `11px ${SANS}`
  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(0,0,0,.65)'
  ctx.fillText(label, x + s / 2 + 1, y + s + 15)
  ctx.fillStyle = '#eaf2ff'
  ctx.fillText(label, x + s / 2, y + s + 14)
  ctx.textAlign = 'left'
}

function drawDesktop(ctx, t) {
  // Windows XP Bliss-style wallpaper: blue sky, green hills
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.42)
  sky.addColorStop(0, '#5a9fe8')
  sky.addColorStop(0.5, '#8cc7ff')
  sky.addColorStop(1, '#b3e0ff')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, W, H * 0.42)

  const hillFar = ctx.createLinearGradient(0, H * 0.35, 0, H * 0.5)
  hillFar.addColorStop(0, '#2d5a27')
  hillFar.addColorStop(1, '#4a8a3a')
  ctx.fillStyle = hillFar
  ctx.beginPath()
  ctx.moveTo(0, H * 0.42)
  ctx.bezierCurveTo(W * 0.25, H * 0.5, W * 0.5, H * 0.32, W * 0.75, H * 0.45)
  ctx.lineTo(W, H * 0.38)
  ctx.lineTo(W, H * 0.42)
  ctx.closePath()
  ctx.fill()

  const hillNear = ctx.createLinearGradient(0, H * 0.45, 0, H * 0.58)
  hillNear.addColorStop(0, '#6db84f')
  hillNear.addColorStop(1, '#4f7a3c')
  ctx.fillStyle = hillNear
  ctx.beginPath()
  ctx.moveTo(0, H * 0.48)
  ctx.bezierCurveTo(W * 0.3, H * 0.58, W * 0.5, H * 0.48, W * 0.7, H * 0.55)
  ctx.lineTo(W, H * 0.5)
  ctx.lineTo(W, H * 0.48)
  ctx.closePath()
  ctx.fill()

  // cloud
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.beginPath()
  ctx.arc(W * 0.2, H * 0.18, 40, 0, Math.PI * 2)
  ctx.arc(W * 0.28, H * 0.18, 50, 0, Math.PI * 2)
  ctx.arc(W * 0.34, H * 0.2, 42, 0, Math.PI * 2)
  ctx.fill()

  const icons = [
    ['MY PROJECTS', 'folder'],
    ['ABOUT ME', 'doc'],
    ['RESUME.EXE', 'computer'],
    ['CONTACT', 'contact'],
    ['RECYCLE BIN', 'trash'],
  ]
  icons.forEach(([label, kind], i) => drawIcon(ctx, 26, 22 + i * 82, label, kind))

  // window
  const wx = 140
  const wy = 110
  const ww = 350
  const wh = 214
  ctx.fillStyle = 'rgba(0,0,0,.15)'
  ctx.fillRect(wx + 6, wy + 6, ww, wh)

  const tg = ctx.createLinearGradient(0, wy, 0, wy + 26)
  tg.addColorStop(0, '#c0d8ff')
  tg.addColorStop(1, '#8fb3e8')
  ctx.fillStyle = tg
  ctx.fillRect(wx, wy, ww, 26)
  ctx.fillStyle = '#000'
  ctx.font = `bold 13px ${SANS}`
  ctx.textAlign = 'left'
  ctx.fillText('welcome.exe', wx + 10, wy + 18)

  ctx.fillStyle = '#ff4444'
  ctx.fillRect(wx + ww - 26, wy + 6, 16, 14)
  ctx.fillStyle = '#fff'
  ctx.font = `bold 11px ${SANS}`
  ctx.textAlign = 'center'
  ctx.fillText('x', wx + ww - 18, wy + 17)

  ctx.fillStyle = '#ece9d8'
  ctx.fillRect(wx, wy + 26, ww, wh - 26)
  ctx.strokeStyle = '#000080'
  ctx.lineWidth = 2
  ctx.strokeRect(wx + 0.5, wy + 0.5, ww - 1, wh - 1)

  ctx.fillStyle = '#000080'
  ctx.font = `bold 22px ${SANS}`
  ctx.textAlign = 'center'
  ctx.fillText('WELCOME TO MY', wx + ww / 2, wy + 72)
  ctx.fillText('DIGITAL WORLD', wx + ww / 2, wy + 98)

  ctx.fillStyle = '#333'
  ctx.font = `14px ${SANS}`
  ctx.fillText('a portfolio from another era', wx + ww / 2, wy + 124)

  const pulse = 0.55 + Math.sin(t * 3.2) * 0.45
  const bx = wx + ww / 2 - 90
  const by = wy + 146
  const bw = 180
  const bh = 34
  ctx.fillStyle = `rgba(200, 240, 74, ${0.35 + pulse * 0.5})`
  ctx.fillRect(bx, by, bw, bh)
  ctx.strokeStyle = `rgba(70, 110, 20, ${0.6 + pulse * 0.5})`
  ctx.lineWidth = 2
  ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1)
  ctx.fillStyle = '#000'
  ctx.font = `bold 14px ${SANS}`
  ctx.fillText('CLICK THE SCREEN TO ENTER', wx + ww / 2, by + 22)

  ctx.fillStyle = '#6b7a9e'
  ctx.font = `11px ${MONO}`
  ctx.fillText('> pointer over the monitor and click', wx + ww / 2, wy + 198)

  // taskbar - Windows XP style green/blue
  const ty = H - 34
  const tb = ctx.createLinearGradient(0, ty, 0, H)
  tb.addColorStop(0, '#1f4ea8')
  tb.addColorStop(0.5, '#2d6bc4')
  tb.addColorStop(1, '#1f4ea8')
  ctx.fillStyle = tb
  ctx.fillRect(0, ty, W, 34)

  ctx.fillStyle = '#2e8b57'
  roundRect(ctx, 6, ty + 5, 80, 24, 8)
  ctx.fill()
  ctx.fillStyle = '#000080'
  ctx.font = `bold 13px ${SANS}`
  ctx.textAlign = 'left'
  ctx.fillText('start', 30, ty + 22)

  ctx.fillStyle = 'rgba(255,255,255,.12)'
  roundRect(ctx, 94, ty + 6, 140, 22, 4)
  ctx.fill()
  ctx.fillStyle = '#eaf2ff'
  ctx.font = `12px ${SANS}`
  ctx.fillText('welcome.exe', 104, ty + 21)

  const now = new Date()
  const clock = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  ctx.textAlign = 'right'
  ctx.fillStyle = '#eaf2ff'
  ctx.font = `12px ${SANS}`
  ctx.fillText(clock, W - 12, ty + 21)
  ctx.textAlign = 'left'
}

function drawFX(ctx, t, reduced) {
  ctx.fillStyle = 'rgba(0,0,0,.12)'
  for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1)

  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.85)
  v.addColorStop(0, 'rgba(0,0,0,0)')
  v.addColorStop(1, 'rgba(0,0,0,0.55)')
  ctx.fillStyle = v
  ctx.fillRect(0, 0, W, H)

  if (!reduced) {
    ctx.fillStyle = `rgba(180,220,255,${0.015 + Math.sin(t * 40) * 0.01})`
    ctx.fillRect(0, 0, W, H)
  }
}

function draw(ctx, t, reduced) {
  if (t < 2.6) drawBoot(ctx, t)
  else drawDesktop(ctx, t)
  drawFX(ctx, t, reduced)
}

function makeCurvedGeometry(w, h) {
  const geo = new THREE.PlaneGeometry(w, h, 28, 20)
  const pos = geo.attributes.position
  const kx = 0.035
  const ky = 0.05
  const maxZ = kx * (w / 2) ** 2 + ky * (h / 2) ** 2
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    pos.setZ(i, maxZ - kx * x * x - ky * y * y)
  }
  pos.needsUpdate = true
  geo.computeVertexNormals()
  return geo
}

export default function CRTScreen({ screenRef, glowRef, onEnter, reduced = false }) {
  const canvas = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    return c
  }, [])
  const ctx = useMemo(() => canvas.getContext('2d'), [canvas])
  const texture = useMemo(() => {
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [canvas])
  const geometry = useMemo(() => makeCurvedGeometry(2.15, 1.55), [])

  useEffect(() => () => {
    texture.dispose()
    geometry.dispose()
  }, [texture, geometry])

  const elapsed = useRef(0)
  const acc = useRef(0)
  useFrame((_, delta) => {
    elapsed.current += delta
    acc.current += delta
    if (acc.current < 1 / 24) return
    acc.current = 0
    draw(ctx, elapsed.current, reduced)
    texture.needsUpdate = true
  })

  return (
    <mesh
      ref={screenRef}
      position={[0, 1.95, 0.655]}
      onClick={(e) => {
        e.stopPropagation()
        if (e.delta > 6) return
        onEnter?.()
      }}
    >
      <primitive object={geometry} attach="geometry" />
      <meshBasicMaterial map={texture} toneMapped={false} />
      <mesh ref={glowRef} scale={[0.995, 0.995, 1]} position={[0, 0, 0.006]}>
        <primitive object={geometry} attach="geometry" />
        <meshBasicMaterial
          color="#bfe4ff"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </mesh>
  )
}
