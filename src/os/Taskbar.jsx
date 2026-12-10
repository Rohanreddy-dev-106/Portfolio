import { useState } from 'react'
import XpIcon from './icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from './WindowManager'
import { getAppTitle } from './appRegistry'
import { playSound } from './audio'
import ContextMenu from './ContextMenu'
import SystemTray from './SystemTray'

export default function Taskbar({ startOpen, onStartClick }) {
  const { t } = useLanguage()
  const {
    windows,
    activeId,
    openApp,
    focusWindow,
    minimizeWindow,
    restoreWindow,
    toggleMaximize,
    closeWindow,
    minimizeAll,
  } = useWindows()
  const [menu, setMenu] = useState(null)
  const labels = t.xp?.taskbar ?? {}

  const onTaskClick = (win) => {
    playSound('click')
    if (win.minimized) restoreWindow(win.id)
    else if (activeId === win.id) minimizeWindow(win.id)
    else focusWindow(win.id)
  }

  const taskMenu = (event, win) => {
    event.preventDefault()
    event.stopPropagation()
    setMenu({
      x: event.clientX,
      y: event.clientY,
      items: [
        {
          label: win.minimized ? labels.restore ?? 'Restore' : labels.minimize ?? 'Minimize',
          onClick: () => (win.minimized ? restoreWindow(win.id) : minimizeWindow(win.id)),
        },
        {
          label: labels.maximize ?? 'Maximize',
          onClick: () => {
            focusWindow(win.id)
            toggleMaximize(win.id)
          },
        },
        { separator: true },
        {
          label: t.window?.close ?? 'Close',
          onClick: () => closeWindow(win.id),
        },
      ],
    })
  }

  return (
    <>
      <div
        className="xp-taskbar"
        onContextMenu={(event) => {
          event.preventDefault()
          setMenu({
            x: event.clientX,
            y: event.clientY,
            items: [
              {
                label: labels.minimizeAll ?? 'Minimize all windows',
                onClick: minimizeAll,
              },
              {
                label: labels.showDesktop ?? 'Show desktop',
                onClick: minimizeAll,
              },
              { separator: true },
              {
                label: labels.properties ?? 'Properties',
                onClick: () => openApp('settings'),
              },
            ],
          })
        }}
      >
        <button
          type="button"
          className="xp-start-button"
          onClick={onStartClick}
          aria-expanded={startOpen}
          aria-haspopup="menu"
          aria-label={t.xp?.start ?? 'Start'}
        >
          <XpIcon name="flag" size={22} className="xp-start-flag" />
          <span>{t.xp?.start ?? 'start'}</span>
        </button>

        <div className="xp-quick-launch" aria-label={labels.quickLaunch ?? 'Quick Launch'}>
          <button
            type="button"
            className="xp-quick-btn"
            onClick={() => openApp('ie')}
            title={labels.internet ?? 'Internet Explorer'}
            aria-label={labels.internet ?? 'Internet Explorer'}
          >
            <XpIcon name="ie" size={18} />
          </button>
          <button
            type="button"
            className="xp-quick-btn"
            onClick={minimizeAll}
            title={labels.showDesktop ?? 'Show Desktop'}
            aria-label={labels.showDesktop ?? 'Show Desktop'}
          >
            <XpIcon name="views" size={18} />
          </button>
          <button
            type="button"
            className="xp-quick-btn"
            onClick={() => openApp('computer')}
            title={getAppTitle(t, 'computer')}
            aria-label={getAppTitle(t, 'computer')}
          >
            <XpIcon name="computer" size={18} />
          </button>
        </div>

        <div className="xp-taskbar-tasks">
          {windows.map((win) => (
            <button
              key={win.id}
              type="button"
              className={`xp-task-btn ${activeId === win.id && !win.minimized ? 'is-active' : ''}`}
              onClick={() => onTaskClick(win)}
              onContextMenu={(event) => taskMenu(event, win)}
              title={win.title || getAppTitle(t, win.appId)}
              aria-pressed={activeId === win.id && !win.minimized}
            >
              <XpIcon name={win.icon} size={16} className="xp-task-btn-icon" />
              <span className="xp-task-btn-label">
                {win.title || getAppTitle(t, win.appId)}
              </span>
            </button>
          ))}
        </div>

        <SystemTray />
      </div>

      {menu && (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          items={menu.items}
          onClose={() => setMenu(null)}
          label={labels.taskbarMenu ?? 'Taskbar menu'}
        />
      )}
    </>
  )
}
