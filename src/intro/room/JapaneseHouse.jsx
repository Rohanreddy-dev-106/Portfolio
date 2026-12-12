import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import houseUrl from '../../assets/japanese-house.glb?url'
import { canvasTexture, createCanvas } from './textures'

/*
 * The Japanese estate is the downloaded japanese-house.glb, loaded once and
 * normalised into the scene. No geometry is recreated or duplicated.
 *
 * Measured native bounds: 14.36 × 5.75 × 10.50, origin at ground centre.
 * Interior: floor y≈0.56, ceiling y≈4.0, walls x≈±5.5, back z≈-4.15,
 * entrance wall z≈1.41 with the sliding door at z≈1.53 (+z face).
 */
export const HOUSE = {
  position: [7.0, 0, 1.2],
  rotationY: -Math.PI / 2,
  scale: 0.42,
  // camera anchors in world space
  approach: [4.68, 0.9, 1.42],
  land: [5.5, 0.45, 1.42],
  door: [6.36, 0.6, 1.42],
  inside: [6.9, 0.685, 1.42],
  lookInside: [8.3, 0.6, 1.42],
}

const S = HOUSE.scale
const PX = HOUSE.position[0]
const PZ = HOUSE.position[2]

/* World-space XZ colliders derived from the measured interior walls.
   world x = PX - nativeZ * S ; world z = PZ + nativeX * S */
export const HOUSE_COLLIDERS = [
  // entrance wall, split around the sliding-door opening (native x 0.1 .. 0.95)
  { minX: PX - 1.62 * S, maxX: PX - 1.30 * S, minZ: PZ - 5.7 * S, maxZ: PZ + 0.1 * S },
  { minX: PX - 1.62 * S, maxX: PX - 1.30 * S, minZ: PZ + 0.95 * S, maxZ: PZ + 5.7 * S },
  // back wall
  { minX: PX + 4.05 * S, maxX: PX + 4.45 * S, minZ: PZ - 5.7 * S, maxZ: PZ + 5.7 * S },
  // side walls
  { minX: PX - 1.62 * S, maxX: PX + 4.45 * S, minZ: PZ - 5.7 * S, maxZ: PZ - 5.3 * S },
  { minX: PX - 1.62 * S, maxX: PX + 4.45 * S, minZ: PZ + 5.3 * S, maxZ: PZ + 5.7 * S },
]

export const WALK_BOUNDS = { minX: 4.75, maxX: 8.7, minZ: -1.6, maxZ: 4.0 }

const floorSmooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Interior floor is raised (tatami level); outside is the garden ground. */
export function houseFloorHeight(x, z) {
  const inside = x > 6.25 && x < 8.9 && z > -1.25 && z < 3.65
  return inside ? 0.235 * floorSmooth(6.28, 6.55, x) : 0
}

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/* ── garden (our own minimal decoration around the GLB) ─────── */

function grassTexture() {
  const [canvas, ctx] = createCanvas(256, 256)
  ctx.fillStyle = '#2f4227'
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 5200; i += 1) {
    ctx.fillStyle =
      Math.random() > 0.5
        ? `rgba(92,122,60,${0.08 + Math.random() * 0.18})`
        : `rgba(26,40,22,${0.08 + Math.random() * 0.18})`
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1 + Math.random() * 3)
  }
  return canvasTexture(canvas, { repeat: [8, 8] })
}

function gravelTexture() {
  const [canvas, ctx] = createCanvas(128, 128)
  ctx.fillStyle = '#8d8778'
  ctx.fillRect(0, 0, 128, 128)
  for (let i = 0; i < 1600; i += 1) {
    const tone = 120 + Math.random() * 90
    ctx.fillStyle = `rgba(${tone},${tone - 6},${tone - 18},${0.35 + Math.random() * 0.5})`
    ctx.fillRect(Math.random() * 128, Math.random() * 128, 1.5, 1.5)
  }
  return canvasTexture(canvas, { repeat: [3, 3] })
}

function makeGardenMaterials() {
  return {
    grass: new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 1, transparent: true }),
    gravel: new THREE.MeshStandardMaterial({ map: gravelTexture(), roughness: 1, transparent: true }),
    moss: new THREE.MeshStandardMaterial({ color: '#3d5a30', roughness: 1, transparent: true }),
    stone: new THREE.MeshStandardMaterial({ color: '#6b6b64', roughness: 0.95, transparent: true }),
    stoneDark: new THREE.MeshStandardMaterial({ color: '#4b4b46', roughness: 0.97, transparent: true }),
    woodDark: new THREE.MeshStandardMaterial({ color: '#33220f', roughness: 0.72, transparent: true }),
    leafRed: new THREE.MeshStandardMaterial({ color: '#a23626', roughness: 0.9, flatShading: true, transparent: true }),
    leafOrange: new THREE.MeshStandardMaterial({ color: '#c26a28', roughness: 0.9, flatShading: true, transparent: true }),
    bamboo: new THREE.MeshStandardMaterial({ color: '#5f7c3a', roughness: 0.8, transparent: true }),
    bambooLeaf: new THREE.MeshStandardMaterial({ color: '#41602b', roughness: 0.9, side: THREE.DoubleSide, transparent: true }),
    lanternPaper: new THREE.MeshStandardMaterial({ color: '#ffe6c0', emissive: '#a86a24', emissiveIntensity: 0.8, roughness: 0.9, transparent: true }),
  }
}

function Maple({ mats, position, scale = 1 }) {
  const blobs = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        p: [Math.cos(i * 2.4) * (0.25 + (i % 3) * 0.2), 1.4 + (i % 4) * 0.28, Math.sin(i * 2.4) * (0.25 + (i % 3) * 0.2)],
        r: 0.3 + (i % 3) * 0.12,
        red: i % 2 === 0,
      })),
    []
  )
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.7, 0]} material={mats.woodDark} castShadow>
        <cylinderGeometry args={[0.05, 0.12, 1.45, 7]} />
      </mesh>
      {blobs.map((b, i) => (
        <mesh key={i} position={b.p} scale={[1, 0.68, 1]} material={b.red ? mats.leafRed : mats.leafOrange} castShadow>
          <icosahedronGeometry args={[b.r, 1]} />
        </mesh>
      ))}
    </group>
  )
}

function Bamboo({ mats, position, stalks = 6 }) {
  const items = useMemo(
    () =>
      Array.from({ length: stalks }, (_, i) => ({
        x: Math.cos(i * 2.1) * (0.12 + (i % 3) * 0.16),
        z: Math.sin(i * 2.1) * (0.12 + (i % 3) * 0.16),
        h: 2.3 + (i % 4) * 0.26,
        tilt: ((i % 3) - 1) * 0.04,
      })),
    [stalks]
  )
  return (
    <group position={position}>
      {items.map((s, i) => (
        <group key={i} position={[s.x, 0, s.z]} rotation={[s.tilt, 0, s.tilt]}>
          <mesh position={[0, s.h / 2, 0]} material={mats.bamboo} castShadow>
            <cylinderGeometry args={[0.032, 0.042, s.h, 6]} />
          </mesh>
          {[0.3, 0.55, 0.8].map((f) => (
            <mesh key={f} position={[0, s.h * f, 0]} material={mats.bamboo}>
              <cylinderGeometry args={[0.045, 0.045, 0.02, 6]} />
            </mesh>
          ))}
          {[0.55, 0.75, 0.92].map((f, j) => (
            <mesh
              key={`l${j}`}
              position={[Math.cos(j * 2.4) * 0.16, s.h * f, Math.sin(j * 2.4) * 0.16]}
              rotation={[0.5, j * 2.4, 0.4]}
              material={mats.bambooLeaf}
            >
              <planeGeometry args={[0.32, 0.07]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function StoneLantern({ mats, position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]} material={mats.stoneDark} castShadow>
        <cylinderGeometry args={[0.3, 0.36, 0.2, 6]} />
      </mesh>
      <mesh position={[0, 0.55, 0]} material={mats.stone} castShadow>
        <cylinderGeometry args={[0.09, 0.13, 0.7, 6]} />
      </mesh>
      <mesh position={[0, 0.95, 0]} material={mats.stoneDark} castShadow>
        <cylinderGeometry args={[0.26, 0.2, 0.12, 6]} />
      </mesh>
      <mesh position={[0, 1.13, 0]} material={mats.lanternPaper}>
        <boxGeometry args={[0.24, 0.24, 0.24]} />
      </mesh>
      <mesh position={[0, 1.33, 0]} rotation={[0, Math.PI / 4, 0]} material={mats.stoneDark} castShadow>
        <coneGeometry args={[0.34, 0.2, 4]} />
      </mesh>
    </group>
  )
}

function Bonsai({ mats, position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]} material={mats.stoneDark} castShadow>
        <boxGeometry args={[0.34, 0.2, 0.26]} />
      </mesh>
      <mesh position={[0, 0.22, 0]} material={mats.woodDark}>
        <boxGeometry args={[0.28, 0.05, 0.2]} />
      </mesh>
      <mesh position={[0.02, 0.42, 0]} rotation={[0, 0, 0.3]} material={mats.woodDark}>
        <cylinderGeometry args={[0.02, 0.04, 0.4, 5]} />
      </mesh>
      {[[-0.08, 0.6, 0, 0.12], [0.1, 0.55, 0.03, 0.09], [0.02, 0.68, -0.02, 0.08]].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1, 0.6, 1]} material={i % 2 ? mats.moss : mats.leafRed}>
          <icosahedronGeometry args={[r, 1]} />
        </mesh>
      ))}
    </group>
  )
}

function Rock({ mats, position, scale = 1 }) {
  return (
    <mesh position={position} scale={[scale, scale * 0.62, scale]} rotation={[0.2, scale * 3, 0.1]} material={mats.stoneDark} castShadow receiveShadow>
      <icosahedronGeometry args={[0.5, 0]} />
    </mesh>
  )
}

/* ── the estate ────────────────────────────────────────────── */

export default function JapaneseHouse({ revealRef }) {
  const gltf = useLoader(GLTFLoader, houseUrl)
  const groupRef = useRef()
  const interiorLight = useRef()
  const lanternLight = useRef()

  const house = gltf.scene

  /* one-time setup: shadows, colour space, fade bookkeeping. Mutates only
     what is idempotent, the cached scene itself is never cloned. */
  const sceneMaterials = useMemo(() => {
    const seen = new Set()
    house.traverse((obj) => {
      if (!obj.isMesh) return
      obj.castShadow = false
      obj.receiveShadow = true
      const list = Array.isArray(obj.material) ? obj.material : [obj.material]
      list.forEach((m) => {
        if (!m || seen.has(m)) return
        seen.add(m)
        if (m.userData.baseOpacity === undefined) {
          m.userData.baseOpacity = m.opacity
          m.userData.alwaysTransparent = m.transparent
        }
        if (m.map) {
          m.map.colorSpace = THREE.SRGBColorSpace
          m.map.anisotropy = 4
        }
      })
    })
    return [...seen]
  }, [house])

  const door = useMemo(() => {
    const node = house.getObjectByName('japanese-house_sliding_door')
    if (node && node.userData.baseX === undefined) node.userData.baseX = node.position.x
    return node
  }, [house])

  const mats = useMemo(makeGardenMaterials, [])
  const gardenMaterials = useMemo(() => Object.values(mats), [mats])
  useEffect(
    () => () => {
      gardenMaterials.forEach((m) => {
        m.map?.dispose()
        m.dispose()
      })
    },
    [gardenMaterials]
  )

  const allMaterials = useMemo(() => [...sceneMaterials, ...gardenMaterials], [sceneMaterials, gardenMaterials])

  useFrame(() => {
    const group = groupRef.current
    if (!group) return
    const reveal = revealRef?.current ?? {}
    const fade = smoothstep(0.5, 1, reveal.lift ?? 0)
    group.visible = fade > 0.003
    if (!group.visible) return

    const fading = fade < 0.999
    allMaterials.forEach((m) => {
      m.opacity = (m.userData.baseOpacity ?? 1) * fade
      if (!m.userData.alwaysTransparent && m.transparent !== fading) m.transparent = fading
    })

    const enter = reveal.enter ?? 0
    const slide = smoothstep(0.06, 0.42, enter)
    if (door) door.position.x = door.userData.baseX + slide * 0.85
    if (interiorLight.current) interiorLight.current.intensity = fade * (0.35 + slide * 2.2)
    if (lanternLight.current) lanternLight.current.intensity = fade * 1.1
  })

  return (
    <group ref={groupRef} visible={false}>
      {/* the downloaded GLB house - single instance, original proportions */}
      <group position={HOUSE.position} rotation={[0, HOUSE.rotationY, 0]} scale={HOUSE.scale}>
        <primitive object={house} />
      </group>

      {/* minimal genkan step at the entrance */}
      <mesh position={[6.34, 0.11, 1.42]} material={mats.stoneDark} receiveShadow>
        <boxGeometry args={[0.34, 0.22, 0.42]} />
      </mesh>

      {/* interior + lantern lights */}
      <pointLight ref={interiorLight} position={[6.95, 1.0, 1.42]} intensity={0} distance={4} decay={2} color="#ffb46a" />
      <pointLight ref={lanternLight} position={[5.1, 1.2, 3.45]} intensity={0} distance={4} decay={2} color="#ffb066" />

      {/* garden decoration around the GLB */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8, -0.04, 3.5]} material={mats.grass} receiveShadow>
        <planeGeometry args={[24, 14.8]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.05, -0.015, 1.2]} material={mats.gravel}>
        <planeGeometry args={[0.7, 3.6]} />
      </mesh>
      {[[4.95, 2.7], [5.1, 3.3], [5.6, 3.8], [6.4, 4.1], [7.3, 4.35], [8.2, 4.6]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.02, z]} material={mats.stone} receiveShadow>
          <cylinderGeometry args={[0.22 - i * 0.01, 0.25 - i * 0.01, 0.06, 7]} />
        </mesh>
      ))}
      {[[5.7, 4.2, 1.4], [9.3, 2.2, 1.0], [8.4, -2.3, 0.8], [10.2, 4.9, 1.2]].map(([x, z, s], i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.012, z]} scale={[s, s * 0.8, 1]} material={mats.moss} receiveShadow>
          <circleGeometry args={[1, 18]} />
        </mesh>
      ))}
      {[[5.9, 4.6, 0.7], [9.6, 1.4, 0.9], [8.2, -2.6, 0.6], [10.5, 4.4, 1.0]].map(([x, z, s], i) => (
        <Rock key={i} mats={mats} position={[x, 0.1, z]} scale={s} />
      ))}
      <Maple mats={mats} position={[9.9, 0, 4.3]} scale={1} />
      <Maple mats={mats} position={[10.6, 0, -1.2]} scale={0.85} />
      <Bamboo mats={mats} position={[10.1, 0, -3.0]} stalks={6} />
      <StoneLantern mats={mats} position={[5.1, 0, 3.45]} />
      <Bonsai mats={mats} position={[5.15, 0, 2.5]} />
    </group>
  )
}
