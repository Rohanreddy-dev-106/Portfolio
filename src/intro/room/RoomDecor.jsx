import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { disposeAll } from './textures'

function Figurine({ position, hair = '#2a2a33', body = '#3b4a6b', scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, -0.16, 0]} castShadow>
        <capsuleGeometry args={[0.11, 0.16, 4, 10]} />
        <meshStandardMaterial color={body} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.1, 0]} castShadow>
        <sphereGeometry args={[0.17, 16, 12]} />
        <meshStandardMaterial color="#f0c9a8" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.14, -0.02]} scale={[1.02, 0.85, 1.02]}>
        <sphereGeometry args={[0.175, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color={hair} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.02, 0.02]}>
        <boxGeometry args={[0.05, 0.02, 0.02]} />
        <meshStandardMaterial color="#222" />
      </mesh>
    </group>
  )
}

function Plant({ position, scale = 1 }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        angle: (i / 9) * Math.PI * 2,
        tilt: 0.5 + (i % 3) * 0.35,
        len: 0.5 + (i % 4) * 0.12,
        h: 0.28 + (i % 5) * 0.08,
      })),
    []
  )
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.16, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.13, 0.32, 14]} />
        <meshStandardMaterial color="#8a4f2d" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.31, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 14]} />
        <meshStandardMaterial color="#2b1d12" roughness={1} />
      </mesh>
      {leaves.map((leaf, i) => (
        <mesh
          key={i}
          position={[Math.cos(leaf.angle) * 0.12, 0.4 + leaf.h, Math.sin(leaf.angle) * 0.12]}
          rotation={[leaf.tilt, leaf.angle, 0]}
          scale={[0.06, leaf.len, 0.16]}
          castShadow
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color={i % 2 ? '#2f6b3a' : '#3f8a4a'} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

function MangaRow({ position, rotation = [0, 0, 0], count = 16, width = 1.7 }) {
  const ref = useRef()
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const material = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.8 }), [])
  const palette = useMemo(
    () => ['#b5523f', '#3f5a8a', '#c8a04a', '#4a7a5a', '#7a4a7a', '#2f3f5a', '#a86a3a', '#5a7a8a'],
    []
  )
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const dummy = new THREE.Object3D()
    const color = new THREE.Color()
    let x = -width / 2
    let placed = 0
    for (let i = 0; i < count; i++) {
      const w = 0.055 + Math.random() * 0.05
      const h = 0.22 + Math.random() * 0.12
      dummy.position.set(x + w / 2, h / 2, (Math.random() - 0.5) * 0.04)
      dummy.rotation.set(0, 0, (Math.random() - 0.5) * 0.06)
      dummy.scale.set(w, h, 0.16)
      dummy.updateMatrix()
      mesh.setMatrixAt(placed, dummy.matrix)
      color.set(palette[placed % palette.length])
      mesh.setColorAt(placed, color)
      x += w + 0.008
      placed++
      if (x > width / 2) break
    }
    mesh.count = placed
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [count, width, palette])
  useEffect(() => () => {
    geo.dispose()
    material.dispose()
  }, [geo, material])
  return (
    <instancedMesh ref={ref} args={[geo, material, count]} position={position} rotation={rotation} castShadow />
  )
}

export default function RoomDecor() {
  const paperMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#f3e6c8', emissive: '#6b4318', emissiveIntensity: 0.5, roughness: 0.9 }),
    []
  )
  const metalMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#b9b2a0', roughness: 0.35, metalness: 0.8 }),
    []
  )
  const ceramicMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2f4a5a', roughness: 0.25, metalness: 0.1 }),
    []
  )
  const paperStackMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#e8e2d2', roughness: 0.95 }),
    []
  )

  useEffect(() => () => disposeAll(paperMat, metalMat, ceramicMat, paperStackMat), [paperMat, metalMat, ceramicMat, paperStackMat])

  return (
    <group>
      {/* manga on the right-wall bookshelf (matches RoomFurniture transform) */}
      <group position={[4.0, 0, 0.9]} rotation={[0, -Math.PI / 2, 0]}>
        {[0.55, 1.05, 1.55, 2.05].map((y) => (
          <MangaRow key={y} position={[0, y + 0.04, 0]} count={18} width={1.7} />
        ))}
      </group>

      {/* manga stack on the side table */}
      <group position={[2.9, 0.65, -2.5]} rotation={[0, 0.4, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, 0.03 + i * 0.055, 0]} rotation={[0, i * 0.12, 0]} castShadow>
            <boxGeometry args={[0.42, 0.05, 0.3]} />
            <meshStandardMaterial color={['#b5523f', '#3f5a8a', '#c8a04a', '#4a7a5a'][i]} roughness={0.8} />
          </mesh>
        ))}
        <Figurine position={[0.12, 0.36, 0.02]} hair="#e8e0f0" body="#7a4a8a" scale={0.85} />
      </group>

      {/* figurines on the desk + shelf */}
      <Figurine position={[-2.55, 1.34, -3.4]} hair="#f2c14a" body="#d96a2b" />
      <Figurine position={[4.0, 0.84, 0.35]} hair="#7ad4f0" body="#3a5a9a" scale={0.9} />
      <Figurine position={[4.0, 1.34, 0.45]} hair="#f05a8a" body="#5a3a7a" scale={0.9} />

      {/* plants */}
      <Plant position={[3.3, 0.0, -3.85]} scale={0.9} />
      <Plant position={[-4.05, 0, -3.5]} scale={1.2} />
      <Plant position={[2.3, 0, -3.7]} scale={0.7} />

      {/* desk stationery */}
      <group position={[-2.2, 1.05, -2.95]}>
        <mesh position={[0, 0.1, 0]} castShadow material={ceramicMat}>
          <cylinderGeometry args={[0.08, 0.08, 0.2, 14]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[Math.cos(i * 2.2) * 0.03, 0.3, Math.sin(i * 2.2) * 0.03]} rotation={[0.12 * i, 0, 0.15 * (i - 1)]}>
            <cylinderGeometry args={[0.012, 0.012, 0.42, 6]} />
            <meshStandardMaterial color={['#c8f04a', '#8b5cf6', '#f472b6'][i]} roughness={0.6} />
          </mesh>
        ))}
      </group>
      <group position={[-2.3, 1.05, -3.55]} rotation={[0, 0.3, 0]}>
        <mesh position={[0, 0.015, 0]} material={paperStackMat}>
          <boxGeometry args={[0.44, 0.03, 0.32]} />
        </mesh>
        <mesh position={[0.03, 0.045, 0.02]} rotation={[0, -0.12, 0]}>
          <boxGeometry args={[0.4, 0.03, 0.3]} />
          <meshStandardMaterial color="#d8d0ba" roughness={0.95} />
        </mesh>
      </group>

      {/* hanging paper lantern near window */}
      <group position={[2.0, 2.95, -3.35]}>
        <mesh material={paperMat} scale={[1, 1.25, 1]} castShadow>
          <sphereGeometry args={[0.28, 20, 16]} />
        </mesh>
        {[-0.36, 0.36].map((y) => (
          <mesh key={y} position={[0, y * 0.95, 0]} material={metalMat}>
            <cylinderGeometry args={[0.12, 0.12, 0.04, 16]} />
          </mesh>
        ))}
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.006, 0.006, 0.6, 4]} />
          <meshStandardMaterial color="#2a2118" />
        </mesh>
      </group>

      {/* bonsai on the tansu */}
      <group position={[-3.85, 1.05, -0.6]} rotation={[0, 0.5, 0]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <boxGeometry args={[0.42, 0.12, 0.28]} />
          <meshStandardMaterial color="#3a2a20" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.13, 0]}>
          <boxGeometry args={[0.36, 0.02, 0.22]} />
          <meshStandardMaterial color="#2b1d12" roughness={1} />
        </mesh>
        <mesh position={[0.02, 0.3, 0]} rotation={[0, 0.3, 0.25]} castShadow>
          <cylinderGeometry args={[0.025, 0.04, 0.4, 7]} />
          <meshStandardMaterial color="#4a3222" roughness={0.9} />
        </mesh>
        <mesh position={[-0.1, 0.44, 0.02]} rotation={[0, 0, 1.1]} castShadow>
          <cylinderGeometry args={[0.015, 0.025, 0.26, 7]} />
          <meshStandardMaterial color="#4a3222" roughness={0.9} />
        </mesh>
        {[[-0.02, 0.55, 0, 0.16], [-0.2, 0.5, 0.03, 0.12], [0.12, 0.48, -0.04, 0.11]].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} scale={[1, 0.55, 1]} castShadow>
            <sphereGeometry args={[r, 10, 8]} />
            <meshStandardMaterial color={i % 2 ? '#2f5a2a' : '#3f6b32'} roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* second paper lantern by the window */}
      <group position={[3.25, 3.1, -3.35]}>
        <mesh material={paperMat} scale={[1, 1.2, 1]} castShadow>
          <sphereGeometry args={[0.19, 16, 12]} />
        </mesh>
        {[-0.25, 0.25].map((y) => (
          <mesh key={y} position={[0, y, 0]} material={metalMat}>
            <cylinderGeometry args={[0.08, 0.08, 0.03, 12]} />
          </mesh>
        ))}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.005, 0.005, 0.5, 4]} />
          <meshStandardMaterial color="#2a2118" />
        </mesh>
      </group>

      {/* wind chime by the window */}
      <group position={[3.5, 3.05, -3.4]}>
        <mesh material={metalMat}>
          <cylinderGeometry args={[0.09, 0.09, 0.02, 16]} />
        </mesh>
        {[-0.05, 0, 0.05].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.003, 0.003, 0.34, 4]} />
              <meshStandardMaterial color="#cfc9b8" transparent opacity={0.6} />
            </mesh>
            <mesh position={[0, -0.4 - i * 0.05, 0]} material={metalMat}>
              <cylinderGeometry args={[0.03, 0.03, 0.16, 10]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* headphones on a stand, on the desk beside the monitor */}
      <group position={[0.62, 1.05, -3.05]} rotation={[0, -0.35, 0]}>
        {/* stand base */}
        <mesh position={[0, 0.01, 0]} material={metalMat}>
          <cylinderGeometry args={[0.1, 0.12, 0.02, 20]} />
        </mesh>
        {/* stand pole */}
        <mesh position={[0, 0.22, 0]} material={metalMat}>
          <cylinderGeometry args={[0.012, 0.012, 0.44, 10]} />
        </mesh>
        {/* stand hook */}
        <mesh position={[0, 0.44, 0]} rotation={[0, 0, Math.PI / 2]} material={metalMat}>
          <cylinderGeometry args={[0.012, 0.012, 0.12, 10]} />
        </mesh>
        {/* headband resting on the hook */}
        <mesh position={[0, 0.27, 0.015]}>
          <torusGeometry args={[0.17, 0.02, 8, 28, Math.PI]} />
          <meshStandardMaterial color="#22232a" roughness={0.5} />
        </mesh>
        {/* earcups attached at the band ends */}
        {[-0.17, 0.17].map((x) => (
          <group key={x} position={[x, 0.27, 0.015]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.062, 0.07, 0.055, 16]} />
              <meshStandardMaterial color="#2c2d35" roughness={0.6} />
            </mesh>
            <mesh position={[x > 0 ? -0.035 : 0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.02, 16]} />
              <meshStandardMaterial color="#1a1b20" roughness={0.8} />
            </mesh>
          </group>
        ))}
      </group>

      {/* mug on the desk */}
      <group position={[0.15, 1.05, -2.85]}>
        <mesh position={[0, 0.07, 0]} castShadow material={ceramicMat}>
          <cylinderGeometry args={[0.07, 0.06, 0.14, 16, 1, true]} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.02, 16]} />
          <meshStandardMaterial color="#20140c" roughness={1} />
        </mesh>
        <mesh position={[0.085, 0.07, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.045, 0.012, 8, 12, Math.PI]} />
          <meshStandardMaterial color="#2f4a5a" roughness={0.25} />
        </mesh>
      </group>
    </group>
  )
}
