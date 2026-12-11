import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { woodTexture, disposeAll } from './textures'

export const DESK = { x: -0.8, top: 1.05, z: -2.85 }
export const LAMP_POS = [0.78, 1.07, -3.4]

export default function RoomFurniture() {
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

  useEffect(
    () => () => disposeAll(woodTex, deskMat, darkMat, fabricMat, cushionMat),
    [woodTex, deskMat, darkMat, fabricMat, cushionMat]
  )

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
        {[0.02, 0.24, 0.46].map((y, i) => (
          <mesh key={i} position={[0.6, 0.58 + y, 0.565]} material={deskMat}>
            <boxGeometry args={[1.7, 0.16, 0.03]} />
          </mesh>
        ))}
        {[0.02, 0.24, 0.46].map((y, i) => (
          <group key={`h${i}`} position={[0.6, 0.58 + y, 0.58]}>
            {/* standoffs attached to the drawer front */}
            {[-0.2, 0.2].map((x) => (
              <mesh key={x} position={[x, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 0.024, 8]} />
                <meshStandardMaterial color="#6b6a63" roughness={0.45} metalness={0.6} />
              </mesh>
            ))}
            {/* pull bar */}
            <mesh position={[0, 0, 0.028]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.02, 0.02, 0.46, 12]} />
              <meshStandardMaterial color="#9a9a8b" roughness={0.35} metalness={0.7} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ---------- chair ---------- */}
      <group position={[-2.5, 0, -1.2]} rotation={[0, 0.28, 0]}>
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
      <group position={LAMP_POS}>
        <mesh position={[0, -0.02, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.18, 0.05, 20]} />
          <meshStandardMaterial color="#2c2c30" roughness={0.4} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.3, 0]} rotation={[0.15, 0, 0.1]}>
          <cylinderGeometry args={[0.02, 0.025, 0.6, 8]} />
          <meshStandardMaterial color="#3a3a40" roughness={0.35} metalness={0.8} />
        </mesh>
        <mesh position={[0.05, 0.62, 0.08]} rotation={[0.35, 0, 0.1]}>
          <coneGeometry args={[0.22, 0.28, 20, 1, true]} />
          <meshStandardMaterial color="#2f4a3a" roughness={0.5} metalness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.05, 0.55, 0.08]}>
          <sphereGeometry args={[0.07, 12, 10]} />
          <meshStandardMaterial color="#ffd9a0" emissive="#ffb45e" emissiveIntensity={2.4} />
        </mesh>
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
