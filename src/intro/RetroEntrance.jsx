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
 * Shows the 3D Japanese-room entrance over the untouched portfolio.
 * State is intentionally in-memory only: every browser reload restarts the intro.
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
      {children}
      {!entered && (
        <Suspense
          fallback={
            <div className="retro-loading">
              <div className="retro-loading-inner">
                <span className="retro-loading-mark">dq</span>
                <p>loading the room…</p>
              </div>
            </div>
          }
        >
          <RetroComputerIntro onEnter={finish} reduced={reduced} />
        </Suspense>
      )}
    </>
  )
}
