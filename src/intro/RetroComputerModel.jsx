import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { extend, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import CRTScreen from './CRTScreen'

extend({ RoundedBoxGeometry })

const MONITOR_CABLE = [
  [0.2, 0.55, -1.1],
  [0.35, 0.22, -1.4],
  [0.1, 0.02, -1.7],
  [0.7, 0.02, -1.9],
  [1.5, 0.02, -1.6],
]
const KEYBOARD_CABLE = [
  [0, 0.06, 0.86],
  [-0.1, 0.03, 0.5],
  [-0.28, 0.03, 0.0],
  [-0.2, 0.03, -0.6],
]
const MOUSE_CABLE = [
  [1.9, 0.06, 1.2],
  [1.7, 0.03, 0.8],
  [1.3, 0.03, 0.1],
  [0.9, 0.03, -0.6],
]

function makePlasticTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#e8e4d8'
  ctx.fillRect(0, 0, 512, 512)
  const g = ctx.createLinearGradient(0, 0, 512, 512)
  g.addColorStop(0, 'rgba(220, 212, 190, 0.2)')
  g.addColorStop(0.5, 'rgba(195, 185, 165, 0.1)')
  g.addColorStop(1, 'rgba(160, 150, 130, 0.2)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 11000; i++) {
    const a = Math.random() * 0.08
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(80,70,50,${a})` : `rgba(255,255,245,${a})`
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1, 1)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function makeBrandTexture(text, sub, size = 22) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 64
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, 256, 64)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#6b6558'
  ctx.font = `bold ${size}px "JetBrains Mono", monospace`
  ctx.fillText(text, 128, 24)
  ctx.font = '9px "JetBrains Mono", monospace'
  ctx.fillStyle = '#8a8578'
  ctx.fillText(sub, 128, 46)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function Cable({ points, radius = 0.014, color = '#24242c' }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
    return new THREE.TubeGeometry(curve, 44, radius, 8, false)
  }, [points, radius])
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <mesh geometry={geometry} castShadow>
      <meshStandardMaterial color={color} roughness={0.72} metalness={0.05} />
    </mesh>
  )
}

const LEGEND_CACHE = new Map()

function legendMaterial(label) {
  if (!label) return null
  if (LEGEND_CACHE.has(label)) return LEGEND_CACHE.get(label)
  const c = document.createElement('canvas')
  c.width = 128
  c.height = 64
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, 128, 64)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#2c2b28'
  const size = label.length > 4 ? 22 : label.length > 2 ? 28 : 34
  ctx.font = `600 ${size}px "DejaVu Sans", Tahoma, sans-serif`
  ctx.fillText(label, 64, 34)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false })
  LEGEND_CACHE.set(label, mat)
  return mat
}

function buildKeyboardLayout() {
  const U = 0.115
  const GAP = 0.006
  const ALPHA = '#ece8dc'
  const MOD = '#d9d3c2'
  const ESC = '#d97a3d'
  const ENTER = '#9fc4b8'

  // [widthUnits, label, depthUnits?] - row 0 is the BACK row (function keys)
  const ROWS = [
    [[1, 'Esc'], [1, 'F1'], [1, 'F2'], [1, 'F3'], [1, 'F4'], [1, 'F5'], [1, 'F6'], [1, 'F7'], [1, 'F8'], [1, 'F9'], [1, 'F10'], [1, 'F11'], [1, 'F12']],
    [[1, '`'], [1, '1'], [1, '2'], [1, '3'], [1, '4'], [1, '5'], [1, '6'], [1, '7'], [1, '8'], [1, '9'], [1, '0'], [1, '-'], [1, '='], [2, 'Backspace']],
    [[1.5, 'Tab'], [1, 'Q'], [1, 'W'], [1, 'E'], [1, 'R'], [1, 'T'], [1, 'Y'], [1, 'U'], [1, 'I'], [1, 'O'], [1, 'P'], [1, '['], [1, ']'], [1.5, '\\']],
    [[1.75, 'Caps'], [1, 'A'], [1, 'S'], [1, 'D'], [1, 'F'], [1, 'G'], [1, 'H'], [1, 'J'], [1, 'K'], [1, 'L'], [1, ';'], [1, "'"], [2.25, 'Enter']],
    [[2.25, 'Shift'], [1, 'Z'], [1, 'X'], [1, 'C'], [1, 'V'], [1, 'B'], [1, 'N'], [1, 'M'], [1, ','], [1, '.'], [1, '/'], [1.75, 'Shift']],
    [[1.25, 'Ctrl'], [1.25, 'Win'], [1.25, 'Alt'], [6.25, ''], [1.25, 'Alt'], [1.25, 'Win'], [1.25, 'Menu'], [1.25, 'Ctrl']],
  ]

  const NUMPAD = [
    [[1, 'Num'], [1, '/'], [1, '*'], [1, '-']],
    [[1, '7'], [1, '8'], [1, '9'], [1, '+', 2]],
    [[1, '4'], [1, '5'], [1, '6']],
    [[1, '1'], [1, '2'], [1, '3'], [1, 'Enter', 2]],
    [[2, '0'], [1, '.']],
  ]

  const keys = []
  let mainTotal = 0

  ROWS.forEach((row, r) => {
    let cx = 0
    const z = r * U
    row.forEach(([w, label]) => {
      let color = ALPHA
      if (r === 0 && label === 'Esc') color = ESC
      else if (r === 3 && label === 'Enter') color = ENTER
      else if (w > 1 || r === 0 || r === 5) color = MOD
      keys.push({ x: cx + (w * U) / 2, z, w, d: 1, color, label })
      cx += w * U + GAP
    })
    mainTotal = cx - GAP
  })

  // arrow cluster between the main block and the numpad
  const ax = mainTotal + 2 * GAP
  keys.push({ x: ax + 1.5 * U, z: 4 * U, w: 1, d: 1, color: ALPHA, label: '↑' })
  keys.push({ x: ax + 0.5 * U, z: 5 * U, w: 1, d: 1, color: ALPHA, label: '←' })
  keys.push({ x: ax + 1.5 * U, z: 5 * U, w: 1, d: 1, color: ALPHA, label: '↓' })
  keys.push({ x: ax + 2.5 * U, z: 5 * U, w: 1, d: 1, color: ALPHA, label: '→' })

  const nx = ax + 3 * U + 2 * GAP
  NUMPAD.forEach((row, r) => {
    let cx = nx
    const z = (r + 1) * U
    row.forEach(([w, label, d = 1]) => {
      let color = MOD
      if (label === 'Enter') color = ENTER
      keys.push({ x: cx + (w * U) / 2, z: z + ((d - 1) * U) / 2, w, d, color, label })
      cx += w * U + GAP
    })
  })

  // centre on x and z
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity
  keys.forEach((k) => {
    minX = Math.min(minX, k.x - (k.w * U) / 2)
    maxX = Math.max(maxX, k.x + (k.w * U) / 2)
    minZ = Math.min(minZ, k.z - ((k.d - 1) * U) / 2)
    maxZ = Math.max(maxZ, k.z + ((k.d - 1) * U) / 2)
  })
  const cx0 = (minX + maxX) / 2
  const cz0 = (minZ + maxZ) / 2
  keys.forEach((k) => {
    k.x -= cx0
    k.z -= cz0
  })
  const width = maxX - minX + 2 * GAP + 0.12
  const depth = maxZ - minZ + U + 2 * GAP + 0.12
  return { keys, width, depth }
}

function KeyboardKeys({ geometry, material, keys }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh || !keys) return
    const dummy = new THREE.Object3D()
    const color = new THREE.Color()
    keys.forEach((k, i) => {
      dummy.position.set(k.x, 0.145, k.z)
      dummy.scale.set(k.w, 1, k.d)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      color.set(k.color)
      mesh.setColorAt(i, color)
    })
    mesh.count = keys.length
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [keys])
  return <instancedMesh ref={ref} args={[geometry, material, 140]} castShadow receiveShadow />
}

function KeyLegends({ keys }) {
  return (
    <group>
      {keys.map((k, i) => {
        const mat = legendMaterial(k.label)
        if (!mat) return null
        return (
          <mesh key={i} position={[k.x, 0.171, k.z]} rotation={[-Math.PI / 2, 0, 0]} material={mat}>
            <planeGeometry args={[0.07, 0.035]} />
          </mesh>
        )
      })}
    </group>
  )
}

function Speaker({ position, flip = 1, plastic, plasticDark, grilleMat }) {
  const coneMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2a2a30', roughness: 0.85, metalness: 0.1 }),
    []
  )
  const surroundMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#15151a', roughness: 0.9 }),
    []
  )
  const knobMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#3a3a40', roughness: 0.5, metalness: 0.5 }),
    []
  )
  return (
    <group position={position}>
      {/* enclosure */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow material={plastic}>
        <roundedBoxGeometry args={[0.42, 0.6, 0.4, 5, 0.04]} />
      </mesh>
      {/* recessed front panel */}
      <mesh position={[0, 0.3, 0.195]} material={plasticDark}>
        <roundedBoxGeometry args={[0.38, 0.54, 0.02, 4, 0.02]} />
      </mesh>
      {/* grille cloth */}
      <mesh position={[0, 0.3, 0.208]} material={grilleMat}>
        <planeGeometry args={[0.34, 0.48]} />
      </mesh>
      {/* woofer surround ring */}
      <mesh position={[0, 0.24, 0.212]} rotation={[Math.PI / 2, 0, 0]} material={surroundMat}>
        <torusGeometry args={[0.115, 0.018, 12, 32]} />
      </mesh>
      {/* woofer cone */}
      <mesh position={[0, 0.24, 0.2]} rotation={[-Math.PI / 2, 0, 0]} material={coneMat}>
        <coneGeometry args={[0.11, 0.06, 28, 1, true]} />
      </mesh>
      {/* dust cap */}
      <mesh position={[0, 0.24, 0.22]} material={coneMat}>
        <sphereGeometry args={[0.032, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      {/* tweeter */}
      <mesh position={[0, 0.44, 0.212]} rotation={[Math.PI / 2, 0, 0]} material={surroundMat}>
        <torusGeometry args={[0.038, 0.01, 10, 24]} />
      </mesh>
      <mesh position={[0, 0.44, 0.205]} rotation={[-Math.PI / 2, 0, 0]} material={coneMat}>
        <coneGeometry args={[0.034, 0.03, 20, 1, true]} />
      </mesh>
      {/* volume knob */}
      <mesh position={[0.12 * flip, 0.09, 0.21]} rotation={[Math.PI / 2, 0, 0]} material={knobMat}>
        <cylinderGeometry args={[0.025, 0.025, 0.02, 16]} />
      </mesh>
      {/* foot pad */}
      <mesh position={[0, 0.005, 0]} material={plasticDark}>
        <boxGeometry args={[0.36, 0.01, 0.34]} />
      </mesh>
    </group>
  )
}

export default function RetroComputerModel({ screenRef, glowRef, onScreenClick, reduced }) {
  const ledRef = useRef()

  const plasticTex = useMemo(makePlasticTexture, [])
  const monitorBrandTex = useMemo(() => makeBrandTexture('EPSON', 'STYLE · COLOR', 20), [])
  const towerBrandTex = useMemo(() => makeBrandTexture('PC', 'ATX TOWER', 18), [])

  const plastic = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: plasticTex,
        color: '#f0ece0',
        roughness: 0.6,
        metalness: 0.03,
        clearcoat: 0.25,
        clearcoatRoughness: 0.55,
      }),
    [plasticTex]
  )
  const plasticDark = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#d8d4c4', roughness: 0.7, metalness: 0.05, clearcoat: 0.18 }),
    []
  )
  const bezelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2e2d28', roughness: 0.55, metalness: 0.3 }),
    []
  )
  const keyMat = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.58, metalness: 0.05 }), [])
  const kbLayout = useMemo(() => buildKeyboardLayout(), [])
  const keyGeo = useMemo(() => new RoundedBoxGeometry(0.108, 0.05, 0.108, 2, 0.013), [])
  const metalMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#8a8578', roughness: 0.45, metalness: 0.65 }),
    []
  )
  const speakerGrilleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#1a1a1e', roughness: 0.9, metalness: 0.05 }),
    [])

  useEffect(
    () => () => {
      plasticTex.dispose()
      monitorBrandTex.dispose()
      towerBrandTex.dispose()
      plastic.dispose()
      plasticDark.dispose()
      bezelMat.dispose()
      keyMat.dispose()
      keyGeo.dispose()
      metalMat.dispose()
      speakerGrilleMat.dispose()
    },
    [
      plasticTex,
      monitorBrandTex,
      towerBrandTex,
      plastic,
      plasticDark,
      bezelMat,
      keyMat,
      keyGeo,
      metalMat,
      speakerGrilleMat,
    ]
  )

  useFrame(({ clock }) => {
    if (!ledRef.current) return
    const t = clock.elapsedTime
    ledRef.current.material.emissiveIntensity = 1.4 + Math.sin(t * 2.6) * 0.6
  })

  return (
    <group>
      {/* ============ MONITOR ============ */}
      <group>
        {/* stand base resting on the desk */}
        <mesh position={[0, 0.03, -0.1]} castShadow receiveShadow material={plasticDark}>
          <roundedBoxGeometry args={[1.5, 0.12, 0.8, 5, 0.05]} />
        </mesh>
        {/* stand column */}
        <mesh position={[0, 0.45, -0.1]} castShadow material={plasticDark}>
          <roundedBoxGeometry args={[0.5, 0.72, 0.32, 4, 0.05]} />
        </mesh>
        {/* tilt arm under the housing */}
        <mesh position={[0, 0.8, -0.05]} castShadow material={plasticDark}>
          <roundedBoxGeometry args={[0.65, 0.1, 0.3, 4, 0.04]} />
        </mesh>

        {/* CRT housing */}
        <mesh position={[0, 1.9, -0.05]} castShadow receiveShadow material={plastic}>
          <roundedBoxGeometry args={[2.7, 2.1, 1.0, 8, 0.12]} />
        </mesh>
        {/* rear CRT bulge (stepped tube casing) */}
        <mesh position={[0, 1.9, -0.5]} castShadow material={plastic}>
          <roundedBoxGeometry args={[2.2, 1.7, 0.4, 6, 0.1]} />
        </mesh>
        <mesh position={[0, 1.9, -0.7]} castShadow material={plastic}>
          <roundedBoxGeometry args={[1.5, 1.15, 0.25, 5, 0.08]} />
        </mesh>
        {/* rear vents */}
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={`rv${i}`} position={[0, 1.65 + i * 0.12, -0.83]} material={bezelMat}>
            <boxGeometry args={[0.9, 0.03, 0.02]} />
          </mesh>
        ))}

        {/* front bezel */}
        <mesh position={[0, 1.9, 0.5]} castShadow receiveShadow material={plastic}>
          <roundedBoxGeometry args={[2.45, 1.9, 0.16, 6, 0.08]} />
        </mesh>
        {/* dark inner bezel behind the glass */}
        <mesh position={[0, 1.95, 0.61]} castShadow material={bezelMat}>
          <roundedBoxGeometry args={[2.15, 1.55, 0.07, 5, 0.05]} />
        </mesh>
        {/* CRT screen content (clickable) */}
        <CRTScreen
          screenRef={screenRef}
          glowRef={glowRef}
          onEnter={onScreenClick}
          reduced={reduced}
        />

        {/* top ventilation slots on the housing */}
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[0, 2.96, -0.5 + i * 0.11]} material={bezelMat}>
            <boxGeometry args={[0.36, 0.02, 0.04]} />
          </mesh>
        ))}

        {/* lower control strip on the bezel lip */}
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={`v${i}`} position={[-1.12 + i * 0.09, 1.06, 0.582]} material={bezelMat}>
            <boxGeometry args={[0.035, 0.1, 0.02]} />
          </mesh>
        ))}

        {/* floppy slot + eject */}
        <mesh position={[-0.6, 1.06, 0.582]} material={bezelMat}>
          <boxGeometry args={[0.55, 0.05, 0.02]} />
        </mesh>
        <mesh position={[-0.28, 1.06, 0.585]} material={bezelMat}>
          <boxGeometry args={[0.12, 0.03, 0.015]} />
        </mesh>

        {/* power button + LED */}
        <mesh position={[0.85, 1.06, 0.585]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.05, 20]} />
          <meshStandardMaterial color="#b8b2a2" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh ref={ledRef} position={[1.02, 1.06, 0.588]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshStandardMaterial color="#5aff6a" emissive="#5aff6a" emissiveIntensity={1.4} />
        </mesh>

        {/* branding on the lower lip */}
        <mesh position={[0.25, 1.06, 0.582]}>
          <planeGeometry args={[0.5, 0.12]} />
          <meshBasicMaterial map={monitorBrandTex} transparent toneMapped={false} />
        </mesh>

        {/* screws on the bezel corners */}
        {[-1.0, 1.0].map((x) =>
          [1.25, 2.7].map((y) => (
            <mesh key={`${x}-${y}`} position={[x, y, 0.585]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.026, 0.026, 0.025, 12]} />
              <meshStandardMaterial color="#8a8578" roughness={0.45} metalness={0.6} />
            </mesh>
          ))
        )}
      </group>

      {/* ============ SPEAKERS ============ */}
      <Speaker position={[-2.05, -0.01, -0.15]} flip={1} plastic={plastic} plasticDark={plasticDark} grilleMat={speakerGrilleMat} />
      <Speaker position={[2.05, -0.01, -0.15]} flip={-1} plastic={plastic} plasticDark={plasticDark} grilleMat={speakerGrilleMat} />

      {/* ============ KEYBOARD ============ */}
      <group position={[0, -0.03, 1.2]}>
        {/* continuous chassis with a slight front lip */}
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow material={plastic}>
          <roundedBoxGeometry args={[kbLayout.width, 0.12, kbLayout.depth, 6, 0.045]} />
        </mesh>
        <mesh position={[0, 0.105, -kbLayout.depth / 2 + 0.06]} castShadow material={plasticDark}>
          <boxGeometry args={[kbLayout.width - 0.04, 0.05, 0.1]} />
        </mesh>
        <KeyboardKeys geometry={keyGeo} material={keyMat} keys={kbLayout.keys} />
        <KeyLegends keys={kbLayout.keys} />
      </group>

      {/* ============ MOUSE ============ */}
      <group position={[1.9, 0.02, 1.2]} rotation={[0, -0.12, 0]}>
        {/* bottom plate */}
        <mesh position={[0, 0.015, 0]} castShadow receiveShadow material={plasticDark}>
          <boxGeometry args={[0.16, 0.03, 0.24]} />
        </mesh>
        {/* main body */}
        <mesh position={[0, 0.055, -0.01]} scale={[0.9, 0.62, 1.35]} castShadow material={plastic}>
          <sphereGeometry args={[0.11, 28, 20]} />
        </mesh>
        {/* left button */}
        <mesh position={[-0.038, 0.088, 0.055]} rotation={[-0.18, 0, 0]} castShadow material={plastic}>
          <roundedBoxGeometry args={[0.068, 0.03, 0.12, 3, 0.012]} />
        </mesh>
        {/* right button */}
        <mesh position={[0.038, 0.088, 0.055]} rotation={[-0.18, 0, 0]} castShadow material={plastic}>
          <roundedBoxGeometry args={[0.068, 0.03, 0.12, 3, 0.012]} />
        </mesh>
        {/* button seam */}
        <mesh position={[0, 0.104, 0.06]} rotation={[-0.18, 0, 0]}>
          <boxGeometry args={[0.006, 0.004, 0.11]} />
          <meshStandardMaterial color="#b8b4a4" roughness={0.8} />
        </mesh>
        {/* scroll wheel */}
        <mesh position={[0, 0.098, 0.02]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.022, 16]} />
          <meshStandardMaterial color="#3a3a40" roughness={0.55} metalness={0.1} />
        </mesh>
        {/* wheel slot */}
        <mesh position={[0, 0.095, 0.02]}>
          <boxGeometry args={[0.032, 0.012, 0.045]} />
          <meshStandardMaterial color="#c8c4b4" roughness={0.7} />
        </mesh>
        {/* cable boot */}
        <mesh position={[0, 0.05, -0.155]} rotation={[Math.PI / 2, 0, 0]} material={plasticDark}>
          <cylinderGeometry args={[0.02, 0.026, 0.05, 12]} />
        </mesh>
      </group>

      {/* ============ CABLES ============ */}
      <Cable points={MONITOR_CABLE} />
      <Cable points={KEYBOARD_CABLE} />
      <Cable points={MOUSE_CABLE} />
    </group>
  )
}
