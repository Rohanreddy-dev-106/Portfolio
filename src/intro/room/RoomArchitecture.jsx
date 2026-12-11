import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { plasterTexture, shojiPaperTexture, woodTexture, disposeAll } from './textures'

export const ROOM = { w: 9, d: 8, h: 4.2 }
const HW = ROOM.w / 2
const HD = ROOM.d / 2
const WT = 0.16

export const WINDOW = { x0: 2.35, x1: 4.15, y0: 1.35, y1: 3.35, z: -HD }

function WallSegment({ size, position, material }) {
  return (
    <mesh position={position} receiveShadow material={material}>
      <boxGeometry args={size} />
    </mesh>
  )
}

export default function RoomArchitecture() {
  const floorTex = useMemo(() => woodTexture({ base: '#6d4726', planks: 8 }), [])
  const wallTex = useMemo(() => plasterTexture({ base: '#b8a184' }), [])
  const paperTex = useMemo(shojiPaperTexture, [])

  const floorMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0.08 }),
    [floorTex]
  )
  const wallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.92, metalness: 0 }),
    [wallTex]
  )
  const woodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#4e331d', roughness: 0.6, metalness: 0.05 }),
    []
  )
  const darkWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#33210f', roughness: 0.65, metalness: 0.05 }),
    []
  )
  const paperMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: paperTex,
        color: '#f6ead2',
        emissive: '#3a2a14',
        emissiveIntensity: 0.35,
        roughness: 0.9,
      }),
    [paperTex]
  )
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#9fc4ff',
        transparent: true,
        opacity: 0.08,
        roughness: 0.06,
        metalness: 0.4,
        side: THREE.DoubleSide,
      }),
    []
  )

  useEffect(
    () => () => disposeAll(floorTex, wallTex, paperTex, floorMat, wallMat, woodMat, darkWoodMat, paperMat, glassMat),
    [floorTex, wallTex, paperTex, floorMat, wallMat, woodMat, darkWoodMat, paperMat, glassMat]
  )

  const winW = WINDOW.x1 - WINDOW.x0
  const winH = WINDOW.y1 - WINDOW.y0
  const winCx = (WINDOW.x0 + WINDOW.x1) / 2
  const winCy = (WINDOW.y0 + WINDOW.y1) / 2

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[ROOM.w, ROOM.d]} />
        <primitive object={floorMat} attach="material" />
      </mesh>

      {/* ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, ROOM.h, 0]}>
        <planeGeometry args={[ROOM.w, ROOM.d]} />
        <meshStandardMaterial color="#241a12" roughness={0.9} />
      </mesh>
      {[-2.7, 0, 2.7].map((z) => (
        <mesh key={z} position={[0, ROOM.h - 0.12, z]} material={darkWoodMat}>
          <boxGeometry args={[ROOM.w, 0.22, 0.24]} />
        </mesh>
      ))}

      {/* left + right walls */}
      <WallSegment size={[WT, ROOM.h, ROOM.d]} position={[-HW, ROOM.h / 2, 0]} material={wallMat} />
      <WallSegment size={[WT, ROOM.h, ROOM.d]} position={[HW, ROOM.h / 2, 0]} material={wallMat} />

      {/* front wall */}
      <WallSegment size={[ROOM.w, ROOM.h, WT]} position={[0, ROOM.h / 2, HD]} material={wallMat} />

      {/* back wall with window opening */}
      <WallSegment
        size={[WINDOW.x0 + HW, ROOM.h, WT]}
        position={[(-HW + WINDOW.x0) / 2, ROOM.h / 2, -HD]}
        material={wallMat}
      />
      <WallSegment
        size={[HW - WINDOW.x1, ROOM.h, WT]}
        position={[(HW + WINDOW.x1) / 2, ROOM.h / 2, -HD]}
        material={wallMat}
      />
      <WallSegment
        size={[winW, WINDOW.y0, WT]}
        position={[winCx, WINDOW.y0 / 2, -HD]}
        material={wallMat}
      />
      <WallSegment
        size={[winW, ROOM.h - WINDOW.y1, WT]}
        position={[winCx, (ROOM.h + WINDOW.y1) / 2, -HD]}
        material={wallMat}
      />

      {/* baseboards */}
      {[
        { pos: [0, 0.09, -HD + WT / 2 + 0.01], size: [ROOM.w, 0.18, 0.06] },
        { pos: [0, 0.09, HD - WT / 2 - 0.01], size: [ROOM.w, 0.18, 0.06] },
        { pos: [-HW + WT / 2 + 0.01, 0.09, 0], size: [0.06, 0.18, ROOM.d] },
        { pos: [HW - WT / 2 - 0.01, 0.09, 0], size: [0.06, 0.18, ROOM.d] },
      ].map((b, i) => (
        <mesh key={i} position={b.pos} material={woodMat}>
          <boxGeometry args={b.size} />
        </mesh>
      ))}

      {/* window frame + lattice + glass */}
      <group position={[0, 0, -HD + WT / 2 + 0.02]}>
        {[
          { pos: [winCx, WINDOW.y0, 0.04], size: [winW + 0.16, 0.1, 0.12] },
          { pos: [winCx, WINDOW.y1, 0.04], size: [winW + 0.16, 0.1, 0.12] },
          { pos: [WINDOW.x0, winCy, 0.04], size: [0.1, winH, 0.12] },
          { pos: [WINDOW.x1, winCy, 0.04], size: [0.1, winH, 0.12] },
          { pos: [winCx, winCy, 0.03], size: [winW, 0.05, 0.07] },
          { pos: [winCx, WINDOW.y0 + winH * 0.5, 0.03], size: [0.05, winH, 0.07] },
        ].map((b, i) => (
          <mesh key={`f${i}`} position={b.pos} material={woodMat}>
            <boxGeometry args={b.size} />
          </mesh>
        ))}
        <mesh position={[winCx, winCy, 0.01]} material={glassMat}>
          <planeGeometry args={[winW, winH]} />
        </mesh>
      </group>

      {/* shoji sliding doors on the left wall */}
      <group position={[-HW + WT / 2 + 0.03, 0, 0.9]} rotation={[0, Math.PI / 2, 0]}>
        {[0, 1].map((panel) => (
          <group key={panel} position={[panel === 0 ? -0.62 : 0.62, 0, panel * 0.05]}>
            <mesh position={[0, 1.5, 0]} material={woodMat}>
              <boxGeometry args={[1.22, 2.82, 0.06]} />
            </mesh>
            <mesh position={[0, 1.42, 0.035]}>
              <boxGeometry args={[1.08, 2.64, 0.01]} />
              <primitive object={paperMat} attach="material" />
            </mesh>
            {[-0.5, 0, 0.5].map((x) => (
              <mesh key={x} position={[x, 1.42, 0.045]} material={woodMat}>
                <boxGeometry args={[0.035, 2.64, 0.02]} />
              </mesh>
            ))}
            {[0.25, 0.9, 1.55, 2.2, 2.6].map((y) => (
              <mesh key={y} position={[0, y, 0.045]} material={woodMat}>
                <boxGeometry args={[1.08, 0.03, 0.02]} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* hanging scroll (kakejiku) on the back wall */}
      <group position={[-0.6, 2.62, HD - WT / 2 - 0.04]} rotation={[0, Math.PI, 0]}>
        <mesh>
          <boxGeometry args={[0.72, 1.6, 0.03]} />
          <meshStandardMaterial color="#2c1d10" roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.04, 0.02]}>
          <planeGeometry args={[0.6, 1.34]} />
          <meshStandardMaterial color="#e9e0c8" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.02, 0.035]}>
          <circleGeometry args={[0.2, 32]} />
          <meshBasicMaterial color="#1a1a1a" transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, -0.32, 0.035]}>
          <planeGeometry args={[0.05, 0.34]} />
          <meshBasicMaterial color="#1a1a1a" transparent opacity={0.7} />
        </mesh>
        <mesh position={[0, 0.8, 0.01]} rotation={[0, 0, Math.PI / 2]} material={woodMat}>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 10]} />
        </mesh>
        <mesh position={[0, -0.82, 0.01]} rotation={[0, 0, Math.PI / 2]} material={darkWoodMat}>
          <cylinderGeometry args={[0.035, 0.035, 0.82, 10]} />
        </mesh>
      </group>

      {/* noren curtain on the front wall */}
      <group position={[1.7, 2.55, HD - WT / 2 - 0.06]}>
        <mesh position={[0, 0.52, 0]} rotation={[0, 0, Math.PI / 2]} material={woodMat}>
          <cylinderGeometry args={[0.035, 0.035, 2.3, 10]} />
        </mesh>
        {[-0.72, -0.24, 0.24, 0.72].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <boxGeometry args={[0.46, 0.95, 0.02]} />
            <meshStandardMaterial color="#2b3d5e" roughness={0.95} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
