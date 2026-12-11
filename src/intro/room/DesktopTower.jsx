import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

function makeBrandTexture(text, sub, size = 20) {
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

/**
 * Beige late-90s ATX tower, standing on its own on the floor.
 */
export default function DesktopTower({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const brandTex = useMemo(() => makeBrandTexture('PC', 'ATX TOWER'), [])
  const plastic = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#efe9d8', roughness: 0.6, metalness: 0.03, clearcoat: 0.2 }),
    []
  )
  const plasticDark = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#d8d4c4', roughness: 0.7, metalness: 0.05 }),
    []
  )
  const bezelMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#2e2d28', roughness: 0.55, metalness: 0.3 }),
    []
  )

  useEffect(
    () => () => {
      brandTex.dispose()
      plastic.dispose()
      plasticDark.dispose()
      bezelMat.dispose()
    },
    [brandTex, plastic, plasticDark, bezelMat]
  )

  return (
    <group position={position} rotation={rotation}>
      {/* main case */}
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow material={plastic}>
        <boxGeometry args={[0.95, 1.85, 0.5]} />
      </mesh>
      {/* top panel */}
      <mesh position={[0, 1.8, 0]} castShadow material={plasticDark}>
        <boxGeometry args={[1.05, 0.08, 0.6]} />
      </mesh>
      {/* front bezel */}
      <mesh position={[0, 0.85, 0.255]} castShadow material={plastic}>
        <boxGeometry args={[0.85, 1.65, 0.04]} />
      </mesh>
      {/* drive bays */}
      <mesh position={[0, 1.52, 0.26]} material={bezelMat}>
        <boxGeometry args={[0.65, 0.14, 0.035]} />
      </mesh>
      <mesh position={[0, 1.28, 0.265]} material={bezelMat}>
        <boxGeometry args={[0.68, 0.1, 0.035]} />
      </mesh>
      <mesh position={[0, 1.04, 0.265]} material={bezelMat}>
        <boxGeometry args={[0.68, 0.1, 0.035]} />
      </mesh>
      {/* buttons */}
      <mesh position={[-0.18, 0.88, 0.268]}>
        <cylinderGeometry args={[0.016, 0.016, 0.01, 10]} />
        <meshStandardMaterial color="#e64a3a" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0.18, 0.88, 0.268]}>
        <cylinderGeometry args={[0.016, 0.016, 0.01, 10]} />
        <meshStandardMaterial color="#8a8578" roughness={0.4} metalness={0.5} />
      </mesh>
      {/* LEDs */}
      <mesh position={[-0.24, 0.88, 0.272]}>
        <sphereGeometry args={[0.014, 10, 10]} />
        <meshStandardMaterial color="#5aff6a" emissive="#5aff6a" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[0.24, 0.88, 0.272]}>
        <sphereGeometry args={[0.014, 10, 10]} />
        <meshStandardMaterial color="#5f9fff" emissive="#5f9fff" emissiveIntensity={1.2} />
      </mesh>
      {/* USB ports */}
      {[-0.22, -0.14].map((x) => (
        <mesh key={x} position={[x, 1.1, 0.269]}>
          <boxGeometry args={[0.03, 0.035, 0.02]} />
          <meshStandardMaterial color="#4a463c" roughness={0.5} metalness={0.6} />
        </mesh>
      ))}
      {/* branding */}
      <mesh position={[0, 0.62, 0.258]}>
        <planeGeometry args={[0.45, 0.1]} />
        <meshBasicMaterial map={brandTex} transparent toneMapped={false} />
      </mesh>
      {/* side seam */}
      <mesh position={[0.47, 0.85, 0]} material={bezelMat}>
        <boxGeometry args={[0.03, 1.7, 0.45]} />
      </mesh>
      {/* rear vent */}
      <mesh position={[0, 1.0, -0.255]} material={bezelMat}>
        <boxGeometry args={[0.4, 0.3, 0.02]} />
      </mesh>
      {/* front vent grille */}
      <mesh position={[0, 0.5, 0.258]}>
        <planeGeometry args={[0.7, 0.4]} />
        <meshStandardMaterial color="#1a1a1e" roughness={0.95} metalness={0} />
      </mesh>
      {/* foot */}
      <mesh position={[0, 0.05, 0]} material={plasticDark}>
        <boxGeometry args={[0.85, 0.1, 0.45]} />
      </mesh>
    </group>
  )
}
