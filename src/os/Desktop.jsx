import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { useSettings } from './SettingsContext'
import { useWindows } from './WindowManager'
import { useDialogs } from './Dialogs'
import { APPS, DESKTOP_ICONS, getAppTitle } from './appRegistry'
import { Wallpaper } from './Wallpapers'
import DesktopIcon from './DesktopIcon'
import ApplicationWindow from './ApplicationWindow'
import Taskbar from './Taskbar'
import StartMenu from './StartMenu'
import ContextMenu from './ContextMenu'
import XpIcon from './icons/XpIcon'
import { playSound } from './audio'

const ICON_WIDTH = 86
const ICON_HEIGHT = 88
const POSITIONS_KEY = 'rohanxp_icon_positions_v2'

function gridPositions(appIds, bounds) {
  const gapX = 92
  const gapY = 90
  const padding = 8
  const rows = Math.max(1, Math.floor((bounds.height - padding * 2) / gapY))
  const positions = {}
  appIds.forEach((appId, index) => {
    positions[appId] = {
      x: padding + Math.floor(index / rows) * gapX,
      y: padding + (index % rows) * gapY,
    }
  })
  return positions
}

function clampPositions(positions, appIds, bounds) {
  const next = {}
  let changed = false
  appIds.forEach((appId) => {
    const current = positions[appId] ?? { x: 8, y: 8 }
    const x = Math.min(Math.max(0, current.x), Math.max(0, bounds.width - ICON_WIDTH))
    const y = Math.min(Math.max(0, current.y), Math.max(0, bounds.height - ICON_HEIGHT))
    next[appId] = { x, y }
    if (x !== current.x || y !== current.y) changed = true
  })
  return changed ? next : positions
}

function loadStoredPositions() {
  try {
    const raw = window.localStorage.getItem(POSITIONS_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed ? parsed : null
  } catch {
    return null
  }
}

export default function Desktop({ onLogOff, onShutDown, onRestart }) {
  const { t } = useLanguage()
  const { settings, recycleItems, emptyRecycle } = useSettings()
  const { windows, activeId, openApp, closeWindow, cycleWindows } = useWindows()
  const { showDialog, confirm } = useDialogs()
  const labels = t.xp?.desktop ?? {}
  const powerLabels = t.xp?.power ?? {}

  const areaRef = useRef(null)
  const initialBounds = {
    width: typeof window === 'undefined' ? 1280 : window.innerWidth,
    height: typeof window === 'undefined' ? 760 : window.innerHeight - 40,
  }
  const [bounds, setBounds] = useState(initialBounds)
  const [positions, setPositions] = useState(
    () => loadStoredPositions() ?? gridPositions(DESKTOP_ICONS, initialBounds)
  )
  const [autoArrange, setAutoArrange] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [startOpen, setStartOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const [powerOpen, setPowerOpen] = useState(false)
  const [standby, setStandby] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  /* Measure the desktop area and clamp icon positions on resize. */
  useEffect(() => {
    const node = areaRef.current
    if (!node) return undefined
    const update = () =>
      setBounds((current) => {
        const next = { width: node.clientWidth, height: node.clientHeight }
        return next.width === current.width && next.height === current.height ? current : next
      })
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setPositions((current) => clampPositions(current, DESKTOP_ICONS, bounds))
  }, [bounds])

  useEffect(() => {
    if (autoArrange) setPositions(gridPositions(DESKTOP_ICONS, bounds))
  }, [autoArrange, bounds])

  /* Persist icon positions. */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(POSITIONS_KEY, JSON.stringify(positions))
      } catch {
        // Storage unavailable: positions stay in memory.
      }
    }, 300)
    return () => window.clearTimeout(timer)
  }, [positions])

  /* Close the Start menu on an outside click. */
  useEffect(() => {
    if (!startOpen) return undefined
    const onPointerDown = (event) => {
      if (event.target.closest('.xp-start-menu') || event.target.closest('.xp-start-button')) return
      setStartOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [startOpen])

  const open = useCallback(
    (appId) => {
      if (appId === 'recycle') {
        openApp('recycle')
        return
      }
      openApp(appId)
    },
    [openApp]
  )

  const refresh = useCallback(() => {
    playSound('click')
    setRefreshing(true)
    window.setTimeout(() => setRefreshing(false), 200)
    setPositions((current) => ({ ...current }))
  }, [])

  /* Global XP keyboard shortcuts. */
  useEffect(() => {
    const onKeyDown = (event) => {
      const inField = event.target.closest('input, textarea, select, [contenteditable="true"]')
      if (event.altKey && event.key === 'Tab') {
        event.preventDefault()
        cycleWindows()
        return
      }
      if (event.altKey && event.key === 'F4') {
        event.preventDefault()
        if (activeId) closeWindow(activeId)
        return
      }
      if (event.key === 'F5' && !inField) {
        event.preventDefault()
        refresh()
        return
      }
      if (event.key === 'Escape') {
        setStartOpen(false)
        setPowerOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeId, closeWindow, cycleWindows, refresh])

  const labelFor = (appId) => getAppTitle(t, appId)

  const openIconMenu = (event, appId) => {
    const items = [
      { label: labels.open ?? 'Open', onClick: () => open(appId) },
      { separator: true },
    ]
    if (appId === 'recycle') {
      items.push({
        label: labels.emptyRecycle ?? 'Empty Recycle Bin',
        disabled: recycleItems.length === 0,
        onClick: async () => {
          const confirmed = await confirm({
            title: labels.emptyRecycle ?? 'Empty Recycle Bin',
            message: labels.emptyRecycleConfirm ?? 'Are you sure you want to delete these items?',
            confirmLabel: labels.empty ?? 'Empty',
            cancelLabel: t.xp?.common?.cancel ?? 'Cancel',
          })
          if (confirmed) {
            emptyRecycle()
            playSound('recycle')
          }
        },
      })
      items.push({ separator: true })
    }
    items.push({
      label: labels.properties ?? 'Properties',
      onClick: () =>
        showDialog({
          title: `${labelFor(appId)} ${labels.properties ?? 'Properties'}`,
          icon: APPS[appId]?.icon ?? 'info',
          message: (
            <div>
              <div style={{ marginBottom: 8 }}>
                <strong>{labelFor(appId)}</strong>
              </div>
              <div>{labels.propertiesType ?? 'Type: Portfolio application'}</div>
              <div>
                {(labels.propertiesTarget ?? 'Target')}: {labelFor(appId)}
              </div>
            </div>
          ),
          buttons: [{ label: t.xp?.common?.ok ?? 'OK', value: true, default: true }],
        }),
    })
    setMenu({ x: event.clientX, y: event.clientY, items, label: labelFor(appId) })
  }

  const openDesktopMenu = (event) => {
    event.preventDefault()
    setStartOpen(false)
    setMenu({
      x: event.clientX,
      y: event.clientY,
      label: labels.desktopMenu ?? 'Desktop',
      items: [
        {
          label: labels.autoArrange ?? 'Auto Arrange Icons',
          checked: autoArrange,
          onClick: () => setAutoArrange((current) => !current),
        },
        {
          label: labels.alignGrid ?? 'Align Icons to Grid',
          onClick: () => setPositions(gridPositions(DESKTOP_ICONS, bounds)),
        },
        {
          label: labels.refresh ?? 'Refresh',
          shortcut: 'F5',
          onClick: refresh,
        },
        { separator: true },
        {
          label: labels.paste ?? 'Paste',
          disabled: true,
        },
        { separator: true },
        {
          label: labels.changeWallpaper ?? 'Change Wallpaper…',
          onClick: () => openApp('settings', { initialTab: 'desktop' }),
        },
        {
          label: labels.displayProperties ?? 'Display Properties…',
          onClick: () => openApp('settings'),
        },
      ],
    })
  }

  const handleLogOff = async () => {
    setStartOpen(false)
    const confirmed = await confirm({
      title: powerLabels.logOffTitle ?? 'Log Off Windows',
      message: powerLabels.logOffMessage ?? 'Are you sure you want to log off?',
      confirmLabel: powerLabels.logOff ?? 'Log Off',
      cancelLabel: t.xp?.common?.cancel ?? 'Cancel',
      icon: 'user',
    })
    if (confirmed) {
      playSound('logoff')
      onLogOff?.()
    }
  }

  return (
    <div className="xp-desktop" data-theme={settings.theme}>
      <div className="xp-desktop-area" ref={areaRef}>
        <Wallpaper id={settings.wallpaper} />

        <div
          className={`xp-icon-layer ${refreshing ? 'is-refreshing' : ''}`}
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setSelectedId(null)
          }}
          onContextMenu={openDesktopMenu}
        >
          {DESKTOP_ICONS.map((appId) => {
            const app = APPS[appId]
            const icon =
              appId === 'recycle'
                ? recycleItems.length > 0
                  ? 'recycleFull'
                  : 'recycleEmpty'
                : app.icon
            return (
              <DesktopIcon
                key={appId}
                appId={appId}
                icon={icon}
                label={labelFor(appId)}
                x={positions[appId]?.x ?? 8}
                y={positions[appId]?.y ?? 8}
                selected={selectedId === appId}
                autoArrange={autoArrange}
                bounds={bounds}
                onSelect={setSelectedId}
                onOpen={open}
                onContextMenu={openIconMenu}
                onMove={(id, x, y) =>
                  setPositions((current) => ({ ...current, [id]: { x, y } }))
                }
              />
            )
          })}
        </div>

        <div className="xp-window-layer">
          {windows.map((win) => (
            <ApplicationWindow key={win.id} win={win} />
          ))}
        </div>
      </div>

      {startOpen && (
        <StartMenu
          onClose={() => setStartOpen(false)}
          onLogOff={handleLogOff}
          onPower={() => {
            setStartOpen(false)
            setPowerOpen(true)
          }}
        />
      )}

      <Taskbar startOpen={startOpen} onStartClick={() => setStartOpen((current) => !current)} />

      {menu && (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          items={menu.items}
          label={menu.label}
          onClose={() => setMenu(null)}
        />
      )}

      {powerOpen && (
        <div className="xp-dialog-overlay">
          <div className="xp-power-dialog" role="dialog" aria-modal="true" aria-label={powerLabels.title ?? 'Turn off computer'}>
            <div className="xp-power-header">
              <XpIcon name="flag" size={30} />
              <span>Rohan XP</span>
            </div>
            <p className="xp-power-question">{powerLabels.question ?? 'What do you want the computer to do?'}</p>
            <div className="xp-power-actions">
              <button
                type="button"
                className="xp-power-action"
                onClick={() => {
                  setPowerOpen(false)
                  setStandby(true)
                }}
              >
                <XpIcon name="clock" size={40} />
                <span>{powerLabels.standBy ?? 'Stand By'}</span>
              </button>
              <button
                type="button"
                className="xp-power-action"
                onClick={() => {
                  setPowerOpen(false)
                  onShutDown?.()
                }}
              >
                <XpIcon name="power" size={40} />
                <span>{powerLabels.turnOff ?? 'Turn Off'}</span>
              </button>
              <button
                type="button"
                className="xp-power-action"
                onClick={() => {
                  setPowerOpen(false)
                  onRestart?.()
                }}
              >
                <XpIcon name="refresh" size={40} />
                <span>{powerLabels.restart ?? 'Restart'}</span>
              </button>
            </div>
            <div className="xp-power-footer">
              <button
                type="button"
                className="xp-btn"
                autoFocus
                onClick={() => setPowerOpen(false)}
              >
                {powerLabels.cancel ?? t.xp?.common?.cancel ?? 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}

      {standby && (
        <div
          className="standby-overlay"
          role="button"
          tabIndex={0}
          onClick={() => setStandby(false)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') setStandby(false)
          }}
        >
          <span>{powerLabels.standbyMessage ?? 'The computer is on stand by.'}</span>
          <span className="standby-cursor">_</span>
          <span style={{ fontSize: 10, opacity: 0.6 }}>
            {powerLabels.standbyWake ?? 'Click to resume'}
          </span>
        </div>
      )}
    </div>
  )
}
