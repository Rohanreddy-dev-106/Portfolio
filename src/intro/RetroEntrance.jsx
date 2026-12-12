import { lazy, Suspense, useCallback, useMemo, useState } from 'react'
import './intro.css'

const RetroComputerIntro = lazy(() => import('./RetroComputerIntro'))

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Shows the 3D Japanese-room entrance, and only mounts the portfolio once the
 * user enters through the monitor. State is intentionally in-memory only:
 * every browser reload restarts the intro.
 */
export default function RetroEntrance({ children }) {
  const reduced = useMemo(prefersReducedMotion, [])
  const [entered, setEntered] = useState(() => {
    if (typeof window === 'undefined') return true
    return !supportsWebGL()
  })

  const finish = useCallback(() => setEntered(true), [])

  return (
    <>
      {entered && children}
      {!entered && (
        <Suspense fallback={null}>
          <RetroComputerIntro onEnter={finish} reduced={reduced} />
        </Suspense>
      )}
    </>
  )
}
