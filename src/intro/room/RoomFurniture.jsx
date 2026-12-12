import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { canvasTexture, createCanvas, woodTexture, disposeAll } from './textures'
import { dragState } from './dragState'
import profilePhoto from '../../assets/photo.jpg'

export const DESK = { x: -0.8, top: 1.05, z: -2.85 }
export const LAMP_POS = [0.9, 1.07, -3.62]

/* Small note tucked in the open drawer - a Death Note style page.
   Add names to CONTRIBUTORS later and they appear on the ruled lines. */
const CONTRIBUTORS = []

function noteTexture() {
  const [canvas, ctx] = createCanvas(512, 360)

  // aged paper
  ctx.fillStyle = '#efe6d0'
  ctx.fillRect(0, 0, 512, 360)
  for (let i = 0; i < 1800; i += 1) {
    ctx.fillStyle = `rgba(120,100,70,${Math.random() * 0.06})`
    ctx.fillRect(Math.random() * 512, Math.random() * 360, 2, 2)
  }

  // double border
  ctx.strokeStyle = '#1c1a17'
  ctx.lineWidth = 3
  ctx.strokeRect(14, 14, 512 - 28, 360 - 28)
  ctx.lineWidth = 1
  ctx.strokeRect(22, 22, 512 - 44, 360 - 44)

  // red margin
  ctx.strokeStyle = 'rgba(150, 40, 35, 0.4)'
  ctx.beginPath()
  ctx.moveTo(56, 22)
  ctx.lineTo(56, 338)
  ctx.stroke()

  // header
  ctx.textAlign = 'center'
  ctx.fillStyle = '#141210'
  ctx.font = 'bold 44px Georgia, "Times New Roman", serif'
  ctx.fillText('DEATH NOTE', 256, 78)
  ctx.font = 'bold 15px Georgia, serif'
  ctx.fillText('- C O N T R I B U T O R S -', 256, 112)

  // ruled lines with (currently empty) name slots
  for (let i = 0; i < 6; i += 1) {
    const y = 150 + i * 32
    ctx.strokeStyle = 'rgba(60, 50, 40, 0.35)'
    ctx.beginPath()
    ctx.moveTo(70, y)
    ctx.lineTo(442, y)
    ctx.stroke()
    if (CONTRIBUTORS[i]) {
      ctx.fillStyle = '#2a2118'
      ctx.font = 'italic 20px Georgia, serif'
      ctx.textAlign = 'left'
      ctx.fillText(CONTRIBUTORS[i], 80, y - 8)
      ctx.textAlign = 'center'
    }
  }

  // small ornament
  ctx.fillStyle = '#1c1a17'
  ctx.save()
  ctx.translate(256, 330)
  ctx.rotate(Math.PI / 4)
  ctx.fillRect(-4, -4, 8, 8)
  ctx.restore()

  return canvasTexture(canvas)
}

/* Chunky brass drawer knob, mounted proud of the drawer face. */
function DrawerKnob({ y, z }) {
  return (
    <group position={[0.6, y, z]}>
      <mesh position={[0, 0, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 0.03, 16]} />
        <meshStandardMaterial color="#7a5a32" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.034, 0.05, 0.05, 16]} />
        <meshStandardMaterial color="#b08a4a" roughness={0.25} metalness={0.8} />
      </mesh>
    </group>
  )
}

/* furniture the chair should not roll through (world XZ, approximate) */
const CHAIR_COLLIDERS = [
  { minX: -2.6, maxX: 1.0, minZ: -3.85, maxZ: -1.85 }, // desk
  { minX: -4.5, maxX: -3.2, minZ: -1.3, maxZ: 0.1 }, // tansu
  { minX: 2.55, maxX: 3.25, minZ: -2.85, maxZ: -2.15 }, // side table
  { minX: 3.75, maxX: 4.45, minZ: -0.1, maxZ: 1.9 }, // bookshelf
  { minX: -4.05, maxX: -2.45, minZ: 1.05, maxZ: 3.85 }, // futon
]
const CHAIR_RADIUS = 0.42

function resolveChairCollisions(pos) {
  for (const b of CHAIR_COLLIDERS) {
    const cx = THREE.MathUtils.clamp(pos.x, b.minX, b.maxX)
    const cz = THREE.MathUtils.clamp(pos.z, b.minZ, b.maxZ)
    const dx = pos.x - cx
    const dz = pos.z - cz
    const d2 = dx * dx + dz * dz
    if (d2 >= CHAIR_RADIUS * CHAIR_RADIUS) continue
    if (d2 > 1e-9) {
      const dist = Math.sqrt(d2)
      pos.x = cx + (dx / dist) * CHAIR_RADIUS
      pos.z = cz + (dz / dist) * CHAIR_RADIUS
    } else {
      const pushes = [
        [pos.x - b.minX, 'x', b.minX - CHAIR_RADIUS],
        [b.maxX - pos.x, 'x', b.maxX + CHAIR_RADIUS],
        [pos.z - b.minZ, 'z', b.minZ - CHAIR_RADIUS],
        [b.maxZ - pos.z, 'z', b.maxZ + CHAIR_RADIUS],
      ].sort((a, b2) => a[0] - b2[0])
      const [, axis, value] = pushes[0]
      if (axis === 'x') pos.x = value
      else pos.z = value
    }
  }
}

export default function RoomFurniture({ drawerOpen = false, onDrawerChange }) {
  const woodTex = useMemo(() => woodTexture({ base: '#6b4423', planks: 4 }), [])
  const deskMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: woodTex, color: '#c9a279', roughness: 0.5, metalness: 0.06 }),
    [woodTex]
  )
  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#3c2614', roughness: 0.6, metalness: 0.05 }),
    []
  )
  const fabricMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#3a3f55', roughness: 0.95, metalness: 0 }),
    []
  )
  const cushionMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#6b3f4e', roughness: 0.95, metalness: 0 }),
    []
  )
  const noteTex = useMemo(noteTexture, [])
  const photoTex = useMemo(() => {
    const tex = new THREE.TextureLoader().load(profilePhoto)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [])
  const photoMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: photoTex,
        emissiveMap: photoTex,
        emissive: '#ffffff',
        emissiveIntensity: 0.42,
        roughness: 0.85,
      }),
    [photoTex]
  )
  const noteMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: noteTex,
        roughness: 0.92,
        emissive: '#6b5a3a',
        emissiveIntensity: 0.38,
      }),
    [noteTex]
  )

  useEffect(
    () => () => disposeAll(woodTex, deskMat, darkMat, fabricMat, cushionMat, noteTex, noteMat, photoTex, photoMat),
    [woodTex, deskMat, darkMat, fabricMat, cushionMat, noteTex, noteMat, photoTex, photoMat]
  )

  /* interactive desk drawer: click to open, the note pops out, × closes it */
  const drawerRef = useRef()
  const noteRef = useRef()
  const closeRef = useRef()
  const noteLight = useRef()
  const openAmount = useRef(0)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const p = openAmount.current + ((drawerOpen ? 1 : 0) - openAmount.current) * (1 - Math.exp(-dt * 7))
    openAmount.current = p
    const eased = p * p * (3 - 2 * p)
    if (drawerRef.current) drawerRef.current.position.z = -0.415 * (1 - eased)
    const t = Math.min(1, Math.max(0, (p - 0.2) / 0.8))
    const back = 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2)
    if (noteRef.current) {
      const pop = Math.min(1, back)
      noteRef.current.scale.setScalar(0.55 + 0.45 * back)
      noteRef.current.position.y = 0.75 + 0.13 * Math.min(back, 1.12)
      noteRef.current.position.z = 0.78 + 0.36 * pop
      noteRef.current.rotation.x = -Math.PI / 2 + (Math.PI / 2 - 0.4) * pop
    }
    if (noteLight.current) noteLight.current.intensity = 0.55 * Math.max(0, (p - 0.3) / 0.7)
    if (closeRef.current) closeRef.current.visible = p > 0.5
  })

  const hover = (cursor) => () => {
    document.body.style.cursor = cursor
  }
  useEffect(
    () => () => {
      document.body.style.cursor = ''
    },
    []
  )

  /* drag & drop the desk chair across the floor */
  const { camera, gl } = useThree()
  const chairRef = useRef()
  const chairPos = useRef(new THREE.Vector3(-0.8, 0, -0.75))
  const drag = useRef({
    active: false,
    offset: new THREE.Vector3(),
    raycaster: new THREE.Raycaster(),
    floor: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
    ndc: new THREE.Vector2(),
    hit: new THREE.Vector3(),
  })

  // single owner of the chair transform: React never reapplies a stale position
  useFrame(() => {
    if (chairRef.current) chairRef.current.position.copy(chairPos.current)
  })

  useEffect(() => {
    const d = drag.current
    const el = gl.domElement
    const setRay = (event) => {
      const rect = el.getBoundingClientRect()
      d.ndc.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      )
      d.raycaster.setFromCamera(d.ndc, camera)
    }
    const onDown = (event) => {
      if (event.target !== el || (event.button !== undefined && event.button !== 0)) return
      if (!chairRef.current) return
      setRay(event)
      if (!d.raycaster.intersectObject(chairRef.current, true).length) return
      // capture-phase: the camera controls never see this press
      event.stopPropagation()
      d.active = true
      dragState.chair = true
      document.body.style.cursor = 'grabbing'
      if (d.raycaster.ray.intersectPlane(d.floor, d.hit)) {
        d.offset.set(chairPos.current.x - d.hit.x, 0, chairPos.current.z - d.hit.z)
      } else {
        d.offset.set(0, 0, 0)
      }
    }
    const onMove = (event) => {
      if (!d.active) return
      setRay(event)
      if (!d.raycaster.ray.intersectPlane(d.floor, d.hit)) return
      chairPos.current.x = THREE.MathUtils.clamp(d.hit.x + d.offset.x, -4.1, 4.1)
      chairPos.current.z = THREE.MathUtils.clamp(d.hit.z + d.offset.z, -3.6, 3.6)
      resolveChairCollisions(chairPos.current)
    }
    const end = () => {
      if (!d.active) return
      d.active = false
      dragState.chair = false
      document.body.style.cursor = ''
    }
    window.addEventListener('pointerdown', onDown, true)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
    window.addEventListener('blur', end)
    return () => {
      window.removeEventListener('pointerdown', onDown, true)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      window.removeEventListener('blur', end)
      dragState.chair = false
    }
  }, [camera, gl])

  const onChairPointerOver = () => {
    if (!drag.current.active) document.body.style.cursor = 'grab'
  }
  const onChairPointerOut = () => {
    if (!drag.current.active) document.body.style.cursor = ''
  }

  return (
    <group>
      {/* ---------- study desk ---------- */}
      <group position={[DESK.x, 0, DESK.z]}>
        <mesh position={[0, 1.0, 0]} castShadow receiveShadow material={deskMat}>
          <boxGeometry args={[3.6, 0.1, 2.0]} />
        </mesh>
        {[-1.55, 1.55].map((x) =>
          [-0.85, 0.85].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.48, z]} castShadow material={darkMat}>
              <boxGeometry args={[0.12, 0.96, 0.12]} />
            </mesh>
          ))
        )}
        <mesh position={[0.6, 0.72, 0]} castShadow material={darkMat}>
          <boxGeometry args={[1.9, 0.5, 1.1]} />
        </mesh>
        {/* closed top / bottom drawers */}
        {[0.02, 0.46].map((y) => (
          <mesh key={y} position={[0.6, 0.58 + y, 0.565]} material={deskMat}>
            <boxGeometry args={[1.7, 0.16, 0.03]} />
          </mesh>
        ))}
        {[0.02, 0.46].map((y) => (
          <DrawerKnob key={y} y={0.58 + y} z={0.58} />
        ))}

        {/* interactive middle drawer */}
        <group ref={drawerRef} position={[0, 0, -0.415]}>
          <mesh
            position={[0.6, 0.82, 0.98]}
            material={deskMat}
            onClick={() => onDrawerChange?.(!drawerOpen)}
            onPointerOver={hover('pointer')}
            onPointerOut={hover('')}
          >
            <boxGeometry args={[1.7, 0.16, 0.03]} />
          </mesh>
          <group
            onClick={() => onDrawerChange?.(!drawerOpen)}
            onPointerOver={hover('pointer')}
            onPointerOut={hover('')}
          >
            <DrawerKnob y={0.82} z={0.995} />
          </group>

          {/* drawer tray */}
          <mesh position={[0.6, 0.735, 0.755]} material={deskMat}>
            <boxGeometry args={[1.66, 0.02, 0.41]} />
          </mesh>
          {[-0.83, 0.83].map((x) => (
            <mesh key={x} position={[0.6 + x, 0.815, 0.755]} material={deskMat}>
              <boxGeometry args={[0.02, 0.17, 0.41]} />
            </mesh>
          ))}
          <mesh position={[0.6, 0.815, 0.56]} material={deskMat}>
            <boxGeometry args={[1.66, 0.17, 0.02]} />
          </mesh>

          {/* the note (pops open) with its close button on the corner */}
          <mesh ref={noteRef} position={[0.6, 0.75, 0.78]} rotation={[-Math.PI / 2, 0, 0.05]} material={noteMat}>
            <planeGeometry args={[0.6, 0.42]} />
            <group
              ref={closeRef}
              position={[0.25, 0.17, 0.012]}
              onClick={(event) => {
                event.stopPropagation()
                onDrawerChange?.(false)
              }}
              onPointerOver={hover('pointer')}
              onPointerOut={hover('')}
            >
              <mesh>
                <circleGeometry args={[0.045, 20]} />
                <meshStandardMaterial color="#8a1f22" roughness={0.4} metalness={0.2} emissive="#5a0a0e" emissiveIntensity={0.6} />
              </mesh>
              {[Math.PI / 4, -Math.PI / 4].map((r) => (
                <mesh key={r} position={[0, 0, 0.006]} rotation={[0, 0, r]}>
                  <boxGeometry args={[0.055, 0.012, 0.008]} />
                  <meshStandardMaterial color="#f4e8e0" roughness={0.5} />
                </mesh>
              ))}
            </group>
          </mesh>
        </group>
        <pointLight ref={noteLight} position={[0.6, 1.1, 1.3]} intensity={0} distance={2.2} decay={2} color="#ffd9a8" />

        {/* framed profile photo */}
        <group position={[-1.3, 1.05, 0.45]} rotation={[-0.1, 0.35, 0]}>
          <mesh position={[0, 0.26, 0.012]} material={photoMat}>
            <planeGeometry args={[0.36, 0.45]} />
          </mesh>
          {[
            { p: [0, 0.495, 0.02], s: [0.42, 0.04, 0.03] },
            { p: [0, 0.02, 0.02], s: [0.42, 0.04, 0.03] },
            { p: [-0.19, 0.26, 0.02], s: [0.04, 0.52, 0.03] },
            { p: [0.19, 0.26, 0.02], s: [0.04, 0.52, 0.03] },
          ].map((bar, i) => (
            <mesh key={i} position={bar.p} material={darkMat} castShadow>
              <boxGeometry args={bar.s} />
            </mesh>
          ))}
          <mesh position={[0, 0.26, -0.006]} material={darkMat}>
            <boxGeometry args={[0.4, 0.5, 0.012]} />
          </mesh>
          <mesh position={[0, 0.14, -0.12]} rotation={[0.5, 0, 0]} material={darkMat}>
            <boxGeometry args={[0.3, 0.36, 0.012]} />
          </mesh>
        </group>
      </group>

      {/* ---------- chair (draggable) ---------- */}
      <group
        ref={chairRef}
        position={[-0.8, 0, -0.75]}
        rotation={[0, Math.PI, 0]}
        onPointerOver={onChairPointerOver}
        onPointerOut={onChairPointerOut}
      >
        <mesh position={[0, 0.55, 0]} castShadow material={fabricMat}>
          <boxGeometry args={[0.78, 0.12, 0.74]} />
        </mesh>
        <mesh position={[0, 0.63, 0]} castShadow material={cushionMat}>
          <boxGeometry args={[0.7, 0.08, 0.64]} />
        </mesh>
        <mesh position={[0, 1.0, -0.33]} castShadow material={fabricMat}>
          <boxGeometry args={[0.72, 0.8, 0.1]} />
        </mesh>
        <mesh position={[0, 1.02, -0.27]} material={cushionMat}>
          <boxGeometry args={[0.6, 0.62, 0.06]} />
        </mesh>
        {[-0.3, 0.3].map((x) =>
          [-0.28, 0.28].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.27, z]} castShadow material={darkMat}>
              <cylinderGeometry args={[0.035, 0.045, 0.55, 8]} />
            </mesh>
          ))
        )}
        <mesh position={[0, 0.12, 0]} material={darkMat}>
          <cylinderGeometry args={[0.22, 0.26, 0.05, 16]} />
        </mesh>
      </group>

      {/* ---------- bookshelf on the right wall ---------- */}
      <group position={[4.0, 0, 0.9]} rotation={[0, -Math.PI / 2, 0]}>
        {[-0.9, 0.9].map((x) => (
          <mesh key={`s${x}`} position={[x, 1.25, 0]} castShadow material={deskMat}>
            <boxGeometry args={[0.06, 2.5, 0.42]} />
          </mesh>
        ))}
        <mesh position={[0, 2.5, 0]} material={deskMat}>
          <boxGeometry args={[1.86, 0.06, 0.42]} />
        </mesh>
        <mesh position={[0, 0.03, 0]} material={deskMat}>
          <boxGeometry args={[1.86, 0.06, 0.42]} />
        </mesh>
        <mesh position={[0, 1.25, -0.2]} material={darkMat}>
          <boxGeometry args={[1.86, 2.44, 0.02]} />
        </mesh>
        {[0.55, 1.05, 1.55, 2.05].map((y) => (
          <mesh key={y} position={[0, y, 0]} material={deskMat}>
            <boxGeometry args={[1.8, 0.04, 0.4]} />
          </mesh>
        ))}
      </group>

      {/* ---------- small side table ---------- */}
      <group position={[2.9, 0, -2.5]}>
        <mesh position={[0, 0.62, 0]} castShadow material={deskMat}>
          <boxGeometry args={[0.66, 0.06, 0.66]} />
        </mesh>
        {[-0.27, 0.27].map((x) =>
          [-0.27, 0.27].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.31, z]} material={darkMat}>
              <boxGeometry args={[0.06, 0.62, 0.06]} />
            </mesh>
          ))
        )}
        <mesh position={[0, 0.18, 0]} material={deskMat}>
          <boxGeometry args={[0.6, 0.04, 0.6]} />
        </mesh>
      </group>

      {/* ---------- desk lamp ---------- */}
      <group position={LAMP_POS} rotation={[0, Math.PI, 0]} scale={0.72}>
        {/* base */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.15, 0.18, 0.05, 24]} />
          <meshStandardMaterial color="#2c2c30" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* lower arm */}
        <mesh position={[-0.05, 0.17, -0.02]} rotation={[0.08, 0, 0.33]} castShadow>
          <cylinderGeometry args={[0.016, 0.02, 0.32, 8]} />
          <meshStandardMaterial color="#3a3a40" roughness={0.35} metalness={0.8} />
        </mesh>
        {/* elbow */}
        <mesh position={[-0.103, 0.325, -0.04]} castShadow>
          <sphereGeometry args={[0.034, 12, 10]} />
          <meshStandardMaterial color="#3a3a40" roughness={0.35} metalness={0.8} />
        </mesh>
        {/* upper arm */}
        <mesh position={[0.018, 0.42, 0]} rotation={[0, 0, -0.9]} castShadow>
          <cylinderGeometry args={[0.014, 0.018, 0.31, 8]} />
          <meshStandardMaterial color="#3a3a40" roughness={0.35} metalness={0.8} />
        </mesh>
        {/* head joint */}
        <mesh position={[0.14, 0.52, 0.02]} castShadow>
          <sphereGeometry args={[0.03, 12, 10]} />
          <meshStandardMaterial color="#3a3a40" roughness={0.35} metalness={0.8} />
        </mesh>
        {/* shade aimed at the desk */}
        <group position={[0.2, 0.44, 0.05]} rotation={[0.3, 0, -0.35]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.05, 0.16, 0.2, 24, 1, true]} />
            <meshStandardMaterial color="#2f4a3a" roughness={0.5} metalness={0.2} side={THREE.DoubleSide} />
          </mesh>
          {/* glowing inner shade */}
          <mesh position={[0, -0.015, 0]}>
            <cylinderGeometry args={[0.042, 0.132, 0.165, 20, 1, true]} />
            <meshStandardMaterial color="#ffdca8" emissive="#ffb45e" emissiveIntensity={1.1} side={THREE.BackSide} />
          </mesh>
          {/* bulb */}
          <mesh position={[0, -0.07, 0]}>
            <sphereGeometry args={[0.05, 14, 10]} />
            <meshStandardMaterial color="#fff0d0" emissive="#ffcf8a" emissiveIntensity={3} />
          </mesh>
        </group>
      </group>

      {/* ---------- tansu storage chest (left wall) ---------- */}
      <group position={[-3.85, 0, -0.6]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow material={deskMat}>
          <boxGeometry args={[1.3, 1.0, 0.6]} />
        </mesh>
        <mesh position={[0, 1.02, 0]} material={darkMat}>
          <boxGeometry args={[1.4, 0.05, 0.66]} />
        </mesh>
        {[0.25, 0.5, 0.75].map((y, i) => (
          <group key={y}>
            <mesh position={[0, y, 0.31]} material={deskMat}>
              <boxGeometry args={[1.16, 0.19, 0.02]} />
            </mesh>
            <mesh position={[0, y, 0.33]}>
              <boxGeometry args={[0.3, 0.03, 0.02]} />
              <meshStandardMaterial color="#8a8578" roughness={0.4} metalness={0.6} />
            </mesh>
          </group>
        ))}
        {[-0.55, 0.55].map((x) =>
          [-0.25, 0.25].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.05, z]} material={darkMat}>
              <boxGeometry args={[0.08, 0.1, 0.08]} />
            </mesh>
          ))
        )}
      </group>

      {/* ---------- rug ---------- */}
      <group position={[-0.5, 0.012, -0.2]} rotation={[0, 0.05, 0]}>
        <mesh receiveShadow>
          <boxGeometry args={[4.6, 0.02, 3.2]} />
          <meshStandardMaterial color="#4a2530" roughness={0.98} />
        </mesh>
        <mesh position={[0, 0.014, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.1, 2.7]} />
          <meshStandardMaterial color="#6b3546" roughness={0.98} />
        </mesh>
        <mesh position={[0, 0.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.6, 2.2]} />
          <meshStandardMaterial color="#7d4055" roughness={0.98} />
        </mesh>
      </group>

      {/* ---------- futon in the corner ---------- */}
      <group position={[-3.25, 0, 2.45]} rotation={[0, 0.18, 0]}>
        <mesh position={[0, 0.12, 0]} receiveShadow material={fabricMat}>
          <boxGeometry args={[1.5, 0.18, 2.7]} />
        </mesh>
        <mesh position={[0, 0.24, 0.3]} material={cushionMat}>
          <boxGeometry args={[1.42, 0.08, 1.9]} />
        </mesh>
        <mesh position={[0, 0.34, -1.05]} material={cushionMat}>
          <boxGeometry args={[0.9, 0.18, 0.5]} />
        </mesh>
        <mesh position={[0, 0.22, -0.5]} rotation={[0.06, 0, 0]}>
          <boxGeometry args={[1.4, 0.06, 0.6]} />
          <meshStandardMaterial color="#d8d2c2" roughness={0.95} />
        </mesh>
      </group>
    </group>
  )
}
