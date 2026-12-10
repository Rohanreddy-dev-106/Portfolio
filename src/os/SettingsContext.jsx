import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { configureAudio } from './audio'

const STORAGE_KEY = 'rohanxp_settings_v1'

const DEFAULT_SETTINGS = {
  wallpaper: 'bliss',
  theme: 'luna',
  soundEnabled: true,
  volume: 0.7,
}

const DEFAULT_RECYCLE = [
  {
    id: 'old-portfolio',
    name: 'old-portfolio.html',
    type: 'HTML File',
    origin: 'C:\\Portfolio',
    docId: 'recycle-old-portfolio',
  },
]

function readStoredSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw)
    return {
      wallpaper: typeof parsed.wallpaper === 'string' ? parsed.wallpaper : DEFAULT_SETTINGS.wallpaper,
      theme: typeof parsed.theme === 'string' ? parsed.theme : DEFAULT_SETTINGS.theme,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      volume: typeof parsed.volume === 'number' ? parsed.volume : DEFAULT_SETTINGS.volume,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(readStoredSettings)
  const [recycleItems, setRecycleItems] = useState(DEFAULT_RECYCLE)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Storage may be unavailable (private mode); settings stay in memory.
    }
    configureAudio({ enabled: settings.soundEnabled, volume: settings.volume })
  }, [settings])

  const setSetting = useCallback((key, value) => {
    setSettings((previous) => ({ ...previous, [key]: value }))
  }, [])

  const resetDesktop = useCallback(() => {
    setSettings(DEFAULT_SETTINGS)
  }, [])

  const emptyRecycle = useCallback(() => setRecycleItems([]), [])
  const restoreRecycle = useCallback(() => setRecycleItems([]), [])

  const value = useMemo(
    () => ({
      settings,
      setSetting,
      resetDesktop,
      recycleItems,
      emptyRecycle,
      restoreRecycle,
    }),
    [settings, setSetting, resetDesktop, recycleItems, emptyRecycle, restoreRecycle]
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings must be used inside SettingsProvider')
  return context
}
