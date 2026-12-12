import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

import onePiece from '../../../anime_wall_posters/01_one_piece_poster.png'
import naruto from '../../../anime_wall_posters/02_naruto_poster.png'
import deathNote from '../../../anime_wall_posters/03_death_note_poster.png'
import attackOnTitan from '../../../anime_wall_posters/04_attack_on_titan_poster.png'
import jujutsuKaisen from '../../../anime_wall_posters/05_jujutsu_kaisen_poster.png'
import demonSlayer from '../../../anime_wall_posters/06_demon_slayer_poster.png'
import evangelion from '../../../anime_wall_posters/07_evangelion_poster.png'
import cowboyBebop from '../../../anime_wall_posters/08_cowboy_bebop_poster.png'

const POSTER_IMAGES = {
  one_piece: onePiece,
  naruto: naruto,
  death_note: deathNote,
  attack_on_titan: attackOnTitan,
  jujutsu_kaisen: jujutsuKaisen,
  demon_slayer: demonSlayer,
  evangelion: evangelion,
  cowboy_bebop: cowboyBebop,
}

/* ---------- wall placement ---------- */

const WALLS = {
  back: { pos: (u, y) => [u, y, -3.9], yaw: 0 },
  front: { pos: (u, y) => [u, y, 3.9], yaw: Math.PI },
  left: { pos: (u, y) => [-4.4, y, u], yaw: Math.PI / 2 },
  right: { pos: (u, y) => [4.4, y, u], yaw: -Math.PI / 2 },
}

/* Layout matches the reference image:
   - Death Note: large, center back wall behind monitor
   - Evangelion: back wall right of the monitor
   - One Piece: top left back wall
   - Naruto: top left back wall (above One Piece area)
   - Demon Slayer: bottom left back wall
   - Jujutsu Kaisen: top right wall
   - Attack on Titan: right wall beside Jujutsu Kaisen
   - Cowboy Bebop: bottom right wall
*/
const POSTERS = [
  // Hero wall (back): Death Note left of the monitor, Evangelion on its right
  { key: 'death_note', wall: 'back', u: -2.85, y: 2.4, w: 1.3, h: 1.95, frame: '#1a1410', tilt: 0.004 },
  { key: 'evangelion', wall: 'back', u: 0.68, y: 2.35, w: 1.0, h: 1.5, frame: '#1b1422', tilt: -0.006 },
  // Left wall
  { key: 'one_piece', wall: 'left', u: -1.6, y: 2.5, w: 1.1, h: 1.65, frame: '#1e160f', tilt: 0.01 },
  { key: 'naruto', wall: 'left', u: 2.4, y: 2.0, w: 1.0, h: 1.5, frame: '#201e14', tilt: 0.012 },
  { key: 'demon_slayer', wall: 'left', u: 2.4, y: 3.6, w: 0.85, h: 1.275, frame: '#1e160f', tilt: 0.015 },
  // Right wall
  { key: 'jujutsu_kaisen', wall: 'right', u: -2.4, y: 2.4, w: 0.95, h: 1.425, frame: '#14121c', tilt: -0.008 },
  { key: 'attack_on_titan', wall: 'right', u: -1.05, y: 2.4, w: 1.0, h: 1.5, frame: '#1e160f', tilt: -0.005 },
  { key: 'cowboy_bebop', wall: 'right', u: 2.6, y: 2.4, w: 0.95, h: 1.425, frame: '#1e170f', tilt: 0.008 },
]

function Poster({ spec }) {
  const { w, h, art, frame, tilt, wall, u, y } = spec

  const paperTex = useMemo(() => {
    const tex = new THREE.TextureLoader().load(art)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [art])

  const frameMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: frame, roughness: 0.45, metalness: 0.4 }),
    [frame]
  )
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#d4e6ff',
        transparent: true,
        opacity: 0.1,
        roughness: 0.03,
        metalness: 0.3,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
      }),
    []
  )
  const shadowMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#080706', roughness: 0.95 }),
    []
  )

  useEffect(() => () => {
    paperTex.dispose()
    frameMat.dispose()
    glassMat.dispose()
    shadowMat.dispose()
  }, [paperTex, frameMat, glassMat, shadowMat])

  const artMeshRef = useRef()

  // cover-crop remap: each PNG (600x900) fills the frame plane without stretching
  useEffect(() => {
    const mesh = artMeshRef.current
    const img = paperTex.image
    if (!mesh || !img || !img.width) return
    const geo = mesh.geometry
    const pos = geo.attributes.position
    const uv = geo.attributes.uv
    const W = img.width
    const H = img.height
    const s = Math.max(w / W, h / H)
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i)
      const v = uv.getY(i)
      uv.setXY(i, u * (w / (s * W)), v * (h / (s * H)))
    }
  }, [paperTex, w, h])

  const placement = WALLS[wall]
  const fw = 0.1
  const bars = [
    { p: [0, (h + fw) / 2, 0.02], s: [w + fw * 2, fw, 0.05] },
    { p: [0, -(h + fw) / 2, 0.02], s: [w + fw * 2, fw, 0.05] },
    { p: [-(w + fw) / 2, 0, 0.02], s: [fw, h, 0.05] },
    { p: [(w + fw) / 2, 0, 0.02], s: [fw, h, 0.05] },
  ]

  return (
    <group position={placement.pos(u, y)} rotation={[0, placement.yaw, tilt]}>
      {/* wall shadow / backing */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[w + fw * 2, h + fw * 2]} />
        <meshStandardMaterial color="#080706" roughness={0.95} />
      </mesh>
      {/* paper backing */}
      <mesh position={[0, 0, -0.012]}>
        <planeGeometry args={[w + 0.02, h + 0.02]} />
        <meshStandardMaterial color="#e9e1cf" roughness={0.95} />
      </mesh>
      {/* real PNG artwork (layered, aspect preserved via cover UV) */}
      <mesh ref={artMeshRef} position={[0, 0, -0.006]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          map={paperTex}
          wrapS={THREE.RepeatWrapping}
          wrapT={THREE.RepeatWrapping}
          emissive="#ffffff"
          emissiveMap={paperTex}
          emissiveIntensity={0.16}
          roughness={0.8}
        />
      </mesh>
      {/* frame bars */}
      {bars.map((bar, i) => (
        <mesh key={i} position={bar.p} material={frameMat} castShadow receiveShadow>
          <boxGeometry args={[bar.s[0], bar.s[1], bar.s[2]]} />
        </mesh>
      ))}
      {/* glass */}
      <mesh position={[0, 0, 0.032]} material={glassMat}>
        <planeGeometry args={[w, h]} />
      </mesh>
    </group>
  )
}

export default function AnimePosters() {
  return (
    <group>
      {POSTERS.map((spec) => {
        const artPath = POSTER_IMAGES[spec.key]
        return (
          <Poster key={spec.key} spec={{ ...spec, art: artPath }} />
        )
      })}
    </group>
  )
}
