import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { PERSONAL } from '../data/portfolioData'
import XpIcon from './icons/XpIcon'
import { playSound, unlockAudio } from './audio'

const LOADING_MS = 1900
const WELCOME_MS = 2800

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function initialStage() {
  if (prefersReducedMotion()) return 'reduced'
  return 'loading'
}

export default function BootSequence({ onDone }) {
  const { t } = useLanguage()
  const copy = t.xp?.boot ?? {}
  const [stage, setStage] = useState(initialStage)
  const doneRef = useRef(false)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    playSound('startup')
    onDone()
  }, [onDone])

  const advance = useCallback(() => {
    unlockAudio()
    setStage((current) => {
      if (current === 'loading') return 'welcome'
      if (current === 'welcome') {
        window.setTimeout(finish, 0)
        return current
      }
      window.setTimeout(finish, 0)
      return current
    })
  }, [finish])

  useEffect(() => {
    const durations = { loading: LOADING_MS, welcome: WELCOME_MS, reduced: 450 }
    const delay = durations[stage] ?? 0
    const timer = window.setTimeout(() => {
      if (stage === 'welcome' || stage === 'reduced') finish()
      else setStage('welcome')
    }, delay)
    return () => window.clearTimeout(timer)
  }, [stage, finish])

  useEffect(() => {
    const onKey = (event) => {
      if (['Enter', ' ', 'Escape'].includes(event.key)) {
        event.preventDefault()
        if (event.key === 'Escape') {
          unlockAudio()
          finish()
        } else {
          advance()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [advance, finish])

  const brand = (
    <span className="boot-brand-mark" aria-hidden="true">
      <XpIcon name="flag" size={44} />
      <span className="boot-brand-lockup">
        <span className="boot-brand-microsoft">Microsoft</span>
        <span className="boot-brand-name">
          Windows <strong className="boot-brand-xp">XP</strong>
        </span>
        <span className="boot-brand-edition">Professional</span>
      </span>
    </span>
  )

  if (stage === 'loading') {
    return (
      <div className="boot-screen" onPointerDown={advance} role="status" aria-live="polite">
        <div className="boot-loading">
          <div className="boot-brand">{brand}</div>
          <div className="boot-loading-track" aria-hidden="true">
            <div className="boot-loading-chunks">
              <span className="boot-loading-chunk" />
              <span className="boot-loading-chunk" />
              <span className="boot-loading-chunk" />
            </div>
          </div>
          <p className="boot-loading-caption">{copy.starting ?? 'Starting up…'}</p>
          <div className="boot-loading-footer">
            <span>{copy.copyright ?? 'Copyright © 2026 Sai Rohan Reddy'}</span>
            <span>{copy.loadingHint ?? 'Click to continue'}</span>
          </div>
        </div>
        <button
          type="button"
          className="boot-skip"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={finish}
        >
          {copy.skip ?? 'Skip'}
        </button>
      </div>
    )
  }

  return (
    <div className="boot-screen" onPointerDown={advance} role="status" aria-live="polite">
      <div className="boot-welcome">
        <header className="boot-welcome-top">
          <span className="boot-welcome-brand">
            <XpIcon name="flag" size={34} />
            <span className="boot-welcome-wordmark">
              <span className="boot-brand-microsoft">Microsoft</span>
              Windows&nbsp;<strong className="boot-brand-xp">XP</strong>
            </span>
          </span>
          <span className="boot-welcome-heading">{copy.welcomeBrand ?? 'Welcome'}</span>
        </header>

        <div className="boot-welcome-main">
          <button type="button" className="boot-user-tile" onClick={finish}>
            <img
              src={PERSONAL.photoUrl}
              alt=""
              className="boot-user-photo"
              width="64"
              height="64"
            />
            <span>
              <span className="boot-user-name">{PERSONAL.name}</span>
              <span className="boot-user-sub" style={{ display: 'block' }}>
                {copy.userSub ?? 'Data Science · Machine Learning · AI'}
              </span>
            </span>
          </button>
          <p className="boot-user-hint">{copy.logonHint ?? 'Click your user name to log on'}</p>
        </div>

        <footer className="boot-welcome-footer">
          <span>{copy.footerLeft ?? 'Copyright © 2026 Sai Rohan Reddy'}</span>
          <span>{copy.footerRight ?? 'To begin, click your user name'}</span>
        </footer>
      </div>
    </div>
  )
}
