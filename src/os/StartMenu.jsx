import { useEffect, useRef, useState } from 'react'
import XpIcon from './icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from './WindowManager'
import { ALL_PROGRAMS, APPS, START_PINNED, START_SYSTEM, getAppTitle } from './appRegistry'
import { PERSONAL } from '../data/portfolioData'
import { playSound } from './audio'

function StartItem({ appId, onOpen, subtitle }) {
  const { t } = useLanguage()
  const app = APPS[appId]
  if (!app) return null
  return (
    <button type="button" className="xp-start-item" onClick={() => onOpen(appId)} role="menuitem">
      <XpIcon name={app.icon} size={24} className="xp-start-item-icon" />
      <span className="xp-start-item-label">
        {getAppTitle(t, appId)}
        {subtitle && <span className="xp-start-item-sub" style={{ display: 'block' }}>{subtitle}</span>}
      </span>
    </button>
  )
}

export default function StartMenu({ onClose, onLogOff, onPower }) {
  const { t } = useLanguage()
  const { openApp, recentApps } = useWindows()
  const [programsOpen, setProgramsOpen] = useState(false)
  const [recentOpen, setRecentOpen] = useState(false)
  const menuRef = useRef(null)
  const labels = t.xp?.startMenu ?? {}

  useEffect(() => {
    menuRef.current?.querySelector('button')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const open = (appId) => {
    playSound('open')
    openApp(appId)
    onClose()
  }

  return (
    <div className="xp-start-menu" ref={menuRef} role="menu" aria-label={t.xp?.start ?? 'Start'}>
      <header className="xp-start-header">
        <img src={PERSONAL.photoUrl} alt="" className="xp-start-avatar" width="42" height="42" />
        <div>
          <div className="xp-start-name">{PERSONAL.name}</div>
          <div style={{ fontSize: 10, opacity: 0.88 }}>
            {labels.userSubtitle ?? 'Data Science · Machine Learning · AI'}
          </div>
        </div>
      </header>

      <div className="xp-start-body">
        <div className="xp-start-left">
          {START_PINNED.map((appId) => (
            <StartItem key={appId} appId={appId} onOpen={open} />
          ))}
          <div className="xp-start-sep" />
          <button
            type="button"
            className="xp-start-item xp-start-all-programs"
            onClick={() => setProgramsOpen((current) => !current)}
            aria-expanded={programsOpen}
            role="menuitem"
          >
            <span className="xp-start-item-icon" aria-hidden="true">
              ▸
            </span>
            <span className="xp-start-item-label">{labels.allPrograms ?? 'All Programs'}</span>
          </button>
        </div>

        <div className="xp-start-right">
          {START_SYSTEM.map((appId) => (
            <StartItem key={appId} appId={appId} onOpen={open} />
          ))}
          <div className="xp-start-sep" />
          <button
            type="button"
            className="xp-start-item"
            onClick={() => setRecentOpen((current) => !current)}
            aria-expanded={recentOpen}
            role="menuitem"
          >
            <XpIcon name="documents" size={22} className="xp-start-item-icon" />
            <span className="xp-start-item-label">
              {labels.recentDocuments ?? 'My Recent Documents'}
            </span>
          </button>
          {recentOpen && (
            <div style={{ paddingLeft: 12 }}>
              {recentApps.length === 0 ? (
                <div className="xp-start-item xp-muted" style={{ fontSize: 10 }}>
                  {labels.noRecent ?? 'No recent documents'}
                </div>
              ) : (
                recentApps.slice(0, 6).map((appId) => (
                  <StartItem key={`recent-${appId}`} appId={appId} onOpen={open} />
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <footer className="xp-start-footer">
        <button type="button" className="xp-start-footer-btn" onClick={onLogOff}>
          <XpIcon name="logoff" size={23} />
          {labels.logOff ?? 'Log Off'}
        </button>
        <button type="button" className="xp-start-footer-btn" onClick={onPower}>
          <XpIcon name="power" size={23} />
          {labels.turnOff ?? 'Turn Off Computer'}
        </button>
      </footer>

      {programsOpen && (
        <div className="xp-start-programs" role="menu" aria-label={labels.allPrograms ?? 'All Programs'}>
          <div className="xp-start-programs-head">
            <span>{labels.allPrograms ?? 'All Programs'}</span>
            <button type="button" onClick={() => setProgramsOpen(false)}>
              {labels.back ?? 'Back'}
            </button>
          </div>
          {ALL_PROGRAMS.map((appId) => (
            <StartItem key={`program-${appId}`} appId={appId} onOpen={open} />
          ))}
        </div>
      )}
    </div>
  )
}
