import * as THREE from 'three'

export function createCanvas(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return [canvas, canvas.getContext('2d')]
}

export function canvasTexture(canvas, { repeat = [1, 1], srgb = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeat[0], repeat[1])
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export function shade(hex, factor) {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * factor)))
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * factor)))
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * factor)))
  return `rgb(${r},${g},${b})`
}

export function woodTexture({ base = '#7a5230', planks = 6, horizontal = true } = {}) {
  const [canvas, ctx] = createCanvas(512, 512)
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 512, 512)
  const plank = 512 / planks
  for (let p = 0; p < planks; p++) {
    const f = 0.85 + Math.random() * 0.3
    ctx.fillStyle = shade(base, f)
    if (horizontal) ctx.fillRect(0, p * plank, 512, plank - 2)
    else ctx.fillRect(p * plank, 0, plank - 2, 512)
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = `rgba(30,16,6,${0.03 + Math.random() * 0.05})`
      ctx.lineWidth = 0.6 + Math.random()
      ctx.beginPath()
      if (horizontal) {
        const y = p * plank + Math.random() * plank
        ctx.moveTo(0, y)
        ctx.bezierCurveTo(170, y + (Math.random() - 0.5) * 8, 340, y + (Math.random() - 0.5) * 8, 512, y)
      } else {
        const x = p * plank + Math.random() * plank
        ctx.moveTo(x, 0)
        ctx.bezierCurveTo(x + (Math.random() - 0.5) * 8, 170, x + (Math.random() - 0.5) * 8, 340, x, 512)
      }
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(16,8,2,0.5)'
    if (horizontal) ctx.fillRect(0, p * plank + plank - 2, 512, 2)
    else ctx.fillRect(p * plank + plank - 2, 0, 2, 512)
  }
  return canvasTexture(canvas)
}

export function plasterTexture({ base = '#b9a488' } = {}) {
  const [canvas, ctx] = createCanvas(512, 512)
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 12000; i++) {
    const a = Math.random() * 0.05
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(60,45,30,${a})` : `rgba(255,250,240,${a})`
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2)
  }
  for (let i = 0; i < 24; i++) {
    ctx.strokeStyle = `rgba(70,55,40,${0.02 + Math.random() * 0.03})`
    ctx.beginPath()
    const x = Math.random() * 512
    const y = Math.random() * 512
    ctx.moveTo(x, y)
    ctx.lineTo(x + (Math.random() - 0.5) * 120, y + (Math.random() - 0.5) * 24)
    ctx.stroke()
  }
  return canvasTexture(canvas)
}

export function shojiPaperTexture() {
  const [canvas, ctx] = createCanvas(256, 256)
  ctx.fillStyle = '#efe6d2'
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = `rgba(150,130,100,${Math.random() * 0.06})`
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5)
  }
  return canvasTexture(canvas)
}

export function labelTexture(lines, { w = 256, h = 128, bg = 'transparent', color = '#e8e2d4', font = 'bold 32px sans-serif', glow = null } = {}) {
  const [canvas, ctx] = createCanvas(w, h)
  if (bg !== 'transparent') {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
  }
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (glow) {
    ctx.shadowColor = glow
    ctx.shadowBlur = 18
  }
  lines.forEach((line, i) => {
    ctx.fillStyle = line.color || color
    ctx.font = line.font || font
    ctx.fillText(line.text, w / 2, h / 2 + (i - (lines.length - 1) / 2) * (line.gap || 40))
  })
  return canvasTexture(canvas)
}

export function disposeAll(...resources) {
  resources.forEach((r) => r?.dispose?.())
}
