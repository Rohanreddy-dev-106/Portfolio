import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import BootSequence from './BootSequence'
import Desktop from './Desktop'
import { WindowManagerProvider } from './WindowManager'
import XpIcon from './icons/XpIcon'
import { PERSONAL } from '../data/portfolioData'
import { playSound, unlockAudio } from './audio'

function LogOffScreen({ onLogOn }) {
  const { t } = useLanguage()
  const copy = t.xp?.logoff ?? {}
  return (
    <div className="boot-screen">
      <div className="boot-welcome">
        <header className="boot-welcome-top">
          <span className="boot-welcome-brand">
            Rohan&nbsp;<strong>XP</strong>
            <span className="boot-brand-xp">Portfolio Edition</span>
          </span>
          <span style={{ fontSize: 13 }}>{copy.heading ?? 'Log Off'}</span>
        </header>
        <div className="boot-welcome-main">
          <button
            type="button"
            className="boot-user-tile"
            onClick={() => {
              unlockAudio()
              playSound('startup')
              onLogOn()
            }}
          >
            <img src={PERSONAL.photoUrl} alt="" className="boot-user-photo" width="64" height="64" />
            <span>
              <span className="boot-user-name">{PERSONAL.name}</span>
              <span className="boot-user-sub" style={{ display: 'block' }}>
                {copy.subtitle ?? 'Click to log back on'}
              </span>
            </span>
          </button>
          <p className="boot-user-hint">{copy.hint ?? 'Your session has ended. Click your user name to continue.'}</p>
        </div>
        <footer className="boot-welcome-footer">
          <span>{copy.footerLeft ?? 'Rohan XP · Portfolio Edition'}</span>
          <span>{copy.footerRight ?? 'Work saved on this computer is not affected.'}</span>
        </footer>
      </div>
    </div>
  )
}

function ShutdownScreen({ onFinished }) {
  const { t } = useLanguage()
  useEffect(() => {
    const timer = window.setTimeout(onFinished, 2300)
    return () => window.clearTimeout(timer)
  }, [onFinished])
  return (
    <div className="shutdown-screen">
      <div className="shutdown-card">
        <div className="shutdown-spinner" aria-hidden="true" />
        <span>{t.xp?.shutdown?.message ?? 'Rohan XP is shutting down…'}</span>
      </div>
    </div>
  )
}

function PowerOffScreen({ onPowerOn }) {
  const { t } = useLanguage()
  return (
    <div className="power-off-screen">
      <p style={{ margin: 0, fontSize: 15, letterSpacing: 0.3 }}>
        {t.xp?.shutdown?.offMessage ?? "It's now safe to turn off your computer."}
      </p>
      <button
        type="button"
        className="power-off-btn"
        onClick={onPowerOn}
        aria-label={t.xp?.shutdown?.powerOn ?? 'Turn the computer on'}
        title={t.xp?.shutdown?.powerOn ?? 'Turn the computer on'}
      >
        <XpIcon name="power" size={42} />
      </button>
      <p style={{ margin: 0, fontSize: 10, color: '#7a7a7a' }}>
        {t.xp?.shutdown?.powerHint ?? 'Press the power button to start again.'}
      </p>
    </div>
  )
}

export default function Session() {
  const [phase, setPhase] = useState('boot')
  const [shutdownTarget, setShutdownTarget] = useState('off')
  const [bootKey, setBootKey] = useState(0)

  /* Unlock audio on the first user gesture, as browsers require. */
  useEffect(() => {
    const unlock = () => {
      unlockAudio()
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('keydown', unlock)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  const startBoot = () => {
    setBootKey((key) => key + 1)
    setPhase('boot')
  }

  const enterDesktop = () => {
    setPhase('desktop')
  }

  if (phase === 'boot') {
    return <BootSequence key={bootKey} onDone={enterDesktop} />
  }

  if (phase === 'desktop') {
    return (
      <WindowManagerProvider>
        <Desktop
          onLogOff={() => setPhase('logoff')}
          onShutDown={() => {
            setShutdownTarget('off')
            playSound('shutdown')
            setPhase('shutdown')
          }}
          onRestart={() => {
            setShutdownTarget('restart')
            playSound('shutdown')
            setPhase('shutdown')
          }}
        />
      </WindowManagerProvider>
    )
  }

  if (phase === 'logoff') {
    return <LogOffScreen onLogOn={enterDesktop} />
  }

  if (phase === 'shutdown') {
    return (
      <ShutdownScreen
        onFinished={() => {
          if (shutdownTarget === 'restart') startBoot()
          else setPhase('off')
        }}
      />
    )
  }

  return <PowerOffScreen onPowerOn={startBoot} />
}
