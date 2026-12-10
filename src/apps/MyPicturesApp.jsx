import { useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import MenuBar from '../os/MenuBar'
import { useLanguage } from '../i18n/LanguageContext'
import { useSettings } from '../os/SettingsContext'
import { useWindows } from '../os/WindowManager'
import { WALLPAPERS, Wallpaper } from '../os/Wallpapers'
import { PERSONAL } from '../data/portfolioData'
import { playSound } from '../os/audio'

export default function MyPicturesApp({ windowId }) {
  const { t } = useLanguage()
  const { settings, setSetting } = useSettings()
  const { openApp, closeWindow } = useWindows()
  const [selected, setSelected] = useState({ type: 'wallpaper', id: settings.wallpaper })
  const [status, setStatus] = useState('')
  const labels = t.xp?.pictures ?? {}

  const wallpaperLabel = (id) => t.xp?.settings?.wallpapers?.[id] ?? id

  const applyWallpaper = (id) => {
    setSetting('wallpaper', id)
    playSound('notify')
    setStatus(labels.applied ?? 'Desktop background changed.')
    window.setTimeout(() => setStatus(''), 2600)
  }

  const activate = (entry) => {
    if (entry.type === 'wallpaper') applyWallpaper(entry.id)
    else openApp('about')
  }

  const selectedLabel =
    selected?.type === 'wallpaper' ? wallpaperLabel(selected.id) : labels.profilePhoto ?? 'Profile photo'

  const menus = [
    {
      label: t.xp?.menus?.file ?? 'File',
      items: [{ label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) }],
    },
    {
      label: t.xp?.menus?.view ?? 'View',
      items: [
        { label: labels.openSettings ?? 'Display Properties', onClick: () => openApp('settings', { initialTab: 'desktop' }) },
        { label: labels.openAbout ?? 'About Me', onClick: () => openApp('about') },
      ],
    },
    {
      label: t.xp?.menus?.help ?? 'Help',
      items: [{ label: labels.help ?? 'Help and Support', onClick: () => openApp('help') }],
    },
  ]

  return (
    <div className="app-explorer pictures-app">
      <MenuBar menus={menus} ariaLabel={labels.menuLabel ?? 'My Pictures menu'} />

      <div className="xp-toolbar">
        <button
          type="button"
          className="xp-tool-btn"
          disabled={selected?.type !== 'wallpaper'}
          onClick={() => selected?.type === 'wallpaper' && applyWallpaper(selected.id)}
        >
          <XpIcon name="image" size={20} />
          <span>{labels.setBackground ?? 'Set as Desktop Background'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => openApp('settings', { initialTab: 'desktop' })}>
          <XpIcon name="settings" size={20} />
          <span>{labels.openSettings ?? 'Display Properties'}</span>
        </button>
      </div>

      <div className="xp-addressbar">
        <span className="xp-address-label">{t.xp?.explorer?.address ?? 'Address'}</span>
        <div className="xp-address-field">
          <XpIcon name="pictures" size={16} />
          <span className="folder-hub-address">{t.xp?.apps?.pictures?.title ?? 'My Pictures'}</span>
        </div>
      </div>

      <div className="explorer-body">
        <aside className="xp-taskpane">
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="image" size={16} /> {labels.tasks ?? 'Picture Tasks'}
            </div>
            <div className="xp-taskpane-body">
              <button
                type="button"
                className="xp-task-link"
                disabled={selected?.type !== 'wallpaper'}
                onClick={() => selected?.type === 'wallpaper' && applyWallpaper(selected.id)}
              >
                {labels.setBackground ?? 'Set as Desktop Background'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('settings', { initialTab: 'desktop' })}>
                {labels.openSettings ?? 'Open Display Properties'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('about')}>
                {labels.openAbout ?? 'Open About Me'}
              </button>
            </div>
          </div>
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="info" size={16} /> {labels.noteTitle ?? 'Note'}
            </div>
            <div className="xp-taskpane-body">
              <p className="pictures-note">
                {labels.note ?? 'All wallpapers are original artwork drawn for this portfolio.'}
              </p>
            </div>
          </div>
        </aside>

        <div className="pictures-grid" role="listbox" aria-label={t.xp?.apps?.pictures?.title ?? 'My Pictures'}>
          {WALLPAPERS.map((wallpaper) => (
            <button
              key={wallpaper.id}
              type="button"
              role="option"
              aria-selected={selected?.type === 'wallpaper' && selected.id === wallpaper.id}
              className={`picture-item ${selected?.type === 'wallpaper' && selected.id === wallpaper.id ? 'is-selected' : ''}`}
              onClick={() => setSelected({ type: 'wallpaper', id: wallpaper.id })}
              onDoubleClick={() => applyWallpaper(wallpaper.id)}
            >
              <span className="picture-thumb">
                <Wallpaper id={wallpaper.id} />
              </span>
              <span className="picture-label">{wallpaperLabel(wallpaper.id)}</span>
              {settings.wallpaper === wallpaper.id && (
                <span className="xp-badge">{labels.current ?? 'Current'}</span>
              )}
            </button>
          ))}

          <button
            type="button"
            role="option"
            aria-selected={selected?.type === 'profile'}
            className={`picture-item ${selected?.type === 'profile' ? 'is-selected' : ''}`}
            onClick={() => setSelected({ type: 'profile' })}
            onDoubleClick={() => openApp('about')}
          >
            <span className="picture-thumb picture-thumb-photo">
              <img src={PERSONAL.photoUrl} alt="" />
            </span>
            <span className="picture-label">{labels.profilePhoto ?? 'Profile photo'}</span>
          </button>
        </div>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">{status || selectedLabel}</span>
        <span className="xp-status-seg">{WALLPAPERS.length + 1} {t.xp?.explorer?.objects?.replace('{count}', '').trim() ?? 'objects'}</span>
      </div>
    </div>
  )
}
