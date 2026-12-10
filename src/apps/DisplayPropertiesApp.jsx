import { useEffect, useMemo, useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useSettings } from '../os/SettingsContext'
import { useWindows } from '../os/WindowManager'
import { WALLPAPERS, Wallpaper } from '../os/Wallpapers'
import { playSound, configureAudio, unlockAudio } from '../os/audio'

const TABS = ['desktop', 'appearance', 'sounds', 'language']
const THEMES = ['luna', 'olive', 'silver']
const SOUND_EVENTS = ['startup', 'shutdown', 'open', 'close', 'error', 'notify', 'menu']

export default function DisplayPropertiesApp({ windowId, initialTab }) {
  const { t, language, setLanguage } = useLanguage()
  const { settings, setSetting, resetDesktop } = useSettings()
  const { closeWindow } = useWindows()
  const labels = t.xp?.settings ?? {}
  const common = t.xp?.common ?? {}
  const [tab, setTab] = useState(TABS.includes(initialTab) ? initialTab : 'desktop')
  const [draft, setDraft] = useState({
    wallpaper: settings.wallpaper,
    theme: settings.theme,
    soundEnabled: settings.soundEnabled,
    volume: settings.volume,
  })

  useEffect(() => {
    if (initialTab && TABS.includes(initialTab)) setTab(initialTab)
  }, [initialTab])

  const dirty =
    draft.wallpaper !== settings.wallpaper ||
    draft.theme !== settings.theme ||
    draft.soundEnabled !== settings.soundEnabled ||
    draft.volume !== settings.volume

  const apply = () => {
    setSetting('wallpaper', draft.wallpaper)
    setSetting('theme', draft.theme)
    setSetting('soundEnabled', draft.soundEnabled)
    setSetting('volume', draft.volume)
  }

  const onOk = () => {
    apply()
    closeWindow(windowId)
  }

  const wallpaperLabel = (id) => labels.wallpapers?.[id] ?? id
  const themeLabel = (id) => labels.themes?.[id] ?? id

  const testSound = (name) => {
    unlockAudio()
    configureAudio({ enabled: draft.soundEnabled, volume: draft.volume })
    playSound(name)
    window.setTimeout(
      () => configureAudio({ enabled: settings.soundEnabled, volume: settings.volume }),
      1600
    )
  }

  const tabLabels = useMemo(
    () => ({
      desktop: labels.desktopTab ?? 'Desktop',
      appearance: labels.appearanceTab ?? 'Appearance',
      sounds: labels.soundsTab ?? 'Sounds',
      language: labels.languageTab ?? 'Language',
    }),
    [labels]
  )

  return (
    <div className="display-app">
      <div className="display-body">
        <div className="xp-tabs display-tabs" role="tablist" aria-label={labels.title ?? 'Display Properties'}>
          {TABS.map((id) => (
            <button
              key={id}
              id={`display-tab-${id}`}
              type="button"
              role="tab"
              className="xp-tab"
              aria-selected={tab === id}
              aria-controls={`display-panel-${id}`}
              onClick={() => setTab(id)}
            >
              {tabLabels[id]}
            </button>
          ))}
        </div>

        <div className="display-panel" id={`display-panel-${tab}`} role="tabpanel" aria-labelledby={`display-tab-${tab}`}>
          {tab === 'desktop' && (
            <div className="display-desktop">
              <div className="display-preview">
                <div className="display-monitor">
                  <div className="display-screen">
                    <Wallpaper id={draft.wallpaper} />
                  </div>
                  <div className="display-monitor-bottom" aria-hidden="true">
                    <span className="display-led" />
                    <span className="display-monitor-stand" />
                  </div>
                </div>
                <div className="display-preview-caption">{wallpaperLabel(draft.wallpaper)}</div>
              </div>

              <fieldset className="xp-fieldset display-wallpaper-list">
                <legend className="xp-legend">{labels.wallpaper ?? 'Background'}</legend>
                {WALLPAPERS.map((wallpaper) => (
                  <label key={wallpaper.id} className="display-wallpaper-option">
                    <input
                      type="radio"
                      name="wallpaper"
                      value={wallpaper.id}
                      checked={draft.wallpaper === wallpaper.id}
                      onChange={() => setDraft((current) => ({ ...current, wallpaper: wallpaper.id }))}
                    />
                    <span className="display-wallpaper-thumb">
                      <Wallpaper id={wallpaper.id} />
                    </span>
                    <span>{wallpaperLabel(wallpaper.id)}</span>
                  </label>
                ))}
              </fieldset>

              <div className="display-desktop-actions">
                <button type="button" className="xp-btn" onClick={() => setDraft((current) => ({ ...current, wallpaper: 'bliss' }))}>
                  {labels.restoreDefault ?? 'Restore default'}
                </button>
                <button type="button" className="xp-btn" onClick={() => setDraft((current) => ({ ...current, ...settings }))}>
                  {labels.undo ?? 'Undo changes'}
                </button>
              </div>
            </div>
          )}

          {tab === 'appearance' && (
            <div className="display-appearance">
              <p className="display-hint">
                {labels.appearanceHint ?? 'Choose a window and taskbar colour scheme. Changes apply to the whole desktop.'}
              </p>
              <fieldset className="xp-fieldset">
                <legend className="xp-legend">{labels.theme ?? 'Windows and buttons'}</legend>
                <div className="display-theme-list">
                  {THEMES.map((theme) => (
                    <label key={theme} className="display-theme-option">
                      <input
                        type="radio"
                        name="theme"
                        value={theme}
                        checked={draft.theme === theme}
                        onChange={() => setDraft((current) => ({ ...current, theme }))}
                      />
                      <span className={`display-theme-swatch theme-${theme}`} aria-hidden="true">
                        <span className="display-theme-title" />
                        <span className="display-theme-content" />
                        <span className="display-theme-taskbar" />
                      </span>
                      <span>{themeLabel(theme)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="button" className="xp-btn" onClick={() => setDraft((current) => ({ ...current, theme: 'luna' }))}>
                {labels.restoreDefault ?? 'Restore default'}
              </button>
            </div>
          )}

          {tab === 'sounds' && (
            <div className="display-sounds">
              <div className="xp-row" style={{ marginBottom: 10 }}>
                <XpIcon name="volume" size={30} />
                <div>
                  <strong>{labels.soundScheme ?? 'Sound scheme'}</strong>
                  <div className="xp-muted xp-small">
                    {labels.soundHint ?? 'Interface sounds are generated in the browser and never autoplay.'}
                  </div>
                </div>
              </div>

              <label className="xp-check" style={{ marginBottom: 8 }}>
                <input
                  type="checkbox"
                  checked={!draft.soundEnabled}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, soundEnabled: !event.target.checked }))
                  }
                />
                {labels.muteAll ?? 'Mute all sounds'}
              </label>

              <div className="display-volume-row">
                <span>{labels.volume ?? 'Volume'}</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={draft.volume}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, volume: Number(event.target.value) }))
                  }
                  aria-label={labels.volume ?? 'Volume'}
                />
                <span>{Math.round(draft.volume * 100)}%</span>
              </div>

              <div className="display-sound-events" role="table" aria-label={labels.soundEvents ?? 'Sound events'}>
                {SOUND_EVENTS.map((name) => (
                  <div className="display-sound-row" key={name} role="row">
                    <span role="cell">
                      <XpIcon name="volume" size={16} /> {labels.soundEvents?.[name] ?? name}
                    </span>
                    <button
                      type="button"
                      className="xp-btn"
                      onClick={() => testSound(name)}
                      disabled={!draft.soundEnabled}
                    >
                      {labels.play ?? 'Play'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'language' && (
            <div className="display-language">
              <XpIcon name="ie" size={40} />
              <div>
                <h3>{labels.languageTitle ?? 'Language'}</h3>
                <p className="display-hint">
                  {labels.languageHint ??
                    'Choose the interface language. Content in both languages comes from the same portfolio files.'}
                </p>
                <label className="display-language-option">
                  <input
                    type="radio"
                    name="language"
                    checked={language === 'en'}
                    onChange={() => setLanguage('en')}
                  />
                  English
                </label>
                <label className="display-language-option">
                  <input
                    type="radio"
                    name="language"
                    checked={language === 'fr'}
                    onChange={() => setLanguage('fr')}
                  />
                  Français
                </label>
                <p className="xp-muted xp-small">
                  {labels.languageApplies ?? 'Language changes apply immediately.'}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="display-footer">
          <button type="button" className="xp-btn xp-btn-default" onClick={onOk}>
            {common.ok ?? 'OK'}
          </button>
          <button type="button" className="xp-btn" onClick={() => closeWindow(windowId)}>
            {common.cancel ?? 'Cancel'}
          </button>
          <button type="button" className="xp-btn" onClick={apply} disabled={!dirty}>
            {common.apply ?? 'Apply'}
          </button>
          <span className="display-footer-spacer" />
          <button
            type="button"
            className="xp-btn"
            onClick={() => {
              resetDesktop()
              setDraft({ wallpaper: 'bliss', theme: 'luna', soundEnabled: true, volume: 0.7 })
            }}
          >
            {labels.resetAll ?? 'Reset all'}
          </button>
        </div>
      </div>
    </div>
  )
}
