import { useEffect, useMemo, useRef, useState } from 'react'
import XpIcon from './icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useSettings } from './SettingsContext'
import { useWindows } from './WindowManager'
import { playSound } from './audio'

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  return now
}

function CalendarPopup({ now, month, setMonth, locale, labels }) {
  const monthLabel = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(month)
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay()
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const weekdayLabels = Array.from({ length: 7 }, (_, index) =>
    new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(new Date(2024, 0, 7 + index))
  )

  const isToday = (day) =>
    day &&
    now.getFullYear() === month.getFullYear() &&
    now.getMonth() === month.getMonth() &&
    now.getDate() === day

  return (
    <>
      <div className="xp-calendar-head">
        <button
          type="button"
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
          aria-label={labels.previousMonth}
        >
          ‹
        </button>
        <span>{monthLabel}</span>
        <button
          type="button"
          onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
          aria-label={labels.nextMonth}
        >
          ›
        </button>
      </div>
      <div className="xp-calendar-grid" role="grid" aria-label={monthLabel}>
        {weekdayLabels.map((day, index) => (
          <span key={`${day}-${index}`} className="xp-calendar-dow">
            {day}
          </span>
        ))}
        {cells.map((day, index) => (
          <span
            key={`${day ?? 'empty'}-${index}`}
            className={`xp-calendar-day ${day ? '' : 'is-empty'} ${isToday(day) ? 'is-today' : ''}`}
          >
            {day ?? '·'}
          </span>
        ))}
      </div>
      <div className="xp-calendar-footer">
        <span>{new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(now)}</span>
        <span>{new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(now)}</span>
      </div>
    </>
  )
}

export default function SystemTray() {
  const { t, language, setLanguage } = useLanguage()
  const { settings, setSetting } = useSettings()
  const { openApp } = useWindows()
  const labels = t.xp?.tray ?? {}
  const now = useClock()
  const [popup, setPopup] = useState(null)
  const [month, setMonth] = useState(() => new Date())
  const [online, setOnline] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine))
  const trayRef = useRef(null)

  const locale = language === 'fr' ? 'fr-FR' : 'en-US'
  const timeLabel = useMemo(
    () => new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(now),
    [locale, now]
  )
  const dateLabel = useMemo(
    () => new Intl.DateTimeFormat(locale, { dateStyle: 'full' }).format(now),
    [locale, now]
  )

  useEffect(() => {
    const onOnline = () => setOnline(true)
    const onOffline = () => setOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  useEffect(() => {
    if (!popup) return undefined
    const onPointerDown = (event) => {
      if (trayRef.current?.contains(event.target)) return
      setPopup(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [popup])

  const togglePopup = (name) => {
    playSound('click')
    if (name === 'clock') setMonth(new Date())
    setPopup((current) => (current === name ? null : name))
  }

  return (
    <div className="xp-tray" ref={trayRef}>
      <div
        className="xp-lang-switch"
        role="group"
        aria-label={labels.language ?? 'Language'}
        data-tray="language"
      >
        {[
          { code: 'en', full: labels.english ?? 'English', short: 'EN' },
          { code: 'fr', full: labels.french ?? 'French', short: 'FR' },
        ].map((option) => (
          <button
            key={option.code}
            type="button"
            className={`xp-lang-btn ${language === option.code ? 'is-active' : ''}`}
            onClick={() => {
              if (language === option.code) return
              playSound('click')
              setLanguage(option.code)
            }}
            aria-pressed={language === option.code}
            title={option.full}
          >
            <span className="xp-lang-short" aria-hidden="true">{option.short}</span>
            <span className="xp-lang-full">{option.full}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="xp-tray-btn"
        onClick={() => togglePopup('volume')}
        aria-expanded={popup === 'volume'}
        aria-haspopup="dialog"
        title={labels.volume ?? 'Volume'}
        aria-label={labels.volume ?? 'Volume'}
        data-tray="volume"
      >
        <XpIcon name="volume" size={16} />
      </button>

      <button
        type="button"
        className="xp-tray-btn"
        onClick={() => togglePopup('network')}
        aria-expanded={popup === 'network'}
        aria-haspopup="dialog"
        title={labels.network ?? 'Network'}
        aria-label={labels.network ?? 'Network'}
        data-tray="network"
      >
        <XpIcon name="network" size={16} />
      </button>

      <span className="xp-tray-divider" aria-hidden="true" />

      <button
        type="button"
        className="xp-tray-clock"
        onClick={() => togglePopup('clock')}
        aria-expanded={popup === 'clock'}
        aria-haspopup="dialog"
        title={dateLabel}
      >
        {timeLabel}
      </button>

      {popup && (
        <div className="xp-tray-popup" role="dialog" aria-label={
          popup === 'volume' ? labels.volume ?? 'Volume' : popup === 'network' ? labels.network ?? 'Network' : labels.dateTime ?? 'Date and time'
        }>
          <div className="xp-tray-popup-title">
            <span>
              {popup === 'volume'
                ? labels.volume ?? 'Volume'
                : popup === 'network'
                  ? labels.network ?? 'Network'
                  : labels.dateTime ?? 'Date and time'}
            </span>
            <button
              type="button"
              className="xp-tray-popup-close"
              onClick={() => setPopup(null)}
              aria-label={t.window?.close ?? 'Close'}
            >
              ×
            </button>
          </div>
          <div className="xp-tray-popup-body">
            {popup === 'volume' && (
              <>
                <div className="xp-volume-row">
                  <XpIcon name="volume" size={22} />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={settings.volume}
                    onChange={(event) => setSetting('volume', Number(event.target.value))}
                    aria-label={labels.volumeLevel ?? 'Volume level'}
                  />
                  <span>{Math.round(settings.volume * 100)}%</span>
                </div>
                <label className="xp-check" style={{ marginBottom: 8 }}>
                  <input
                    type="checkbox"
                    checked={!settings.soundEnabled}
                    onChange={(event) => setSetting('soundEnabled', !event.target.checked)}
                  />
                  {labels.mute ?? 'Mute'}
                </label>
                <button
                  type="button"
                  className="xp-btn"
                  style={{ width: '100%', marginBottom: 8 }}
                  onClick={() => playSound('notify')}
                  disabled={!settings.soundEnabled}
                >
                  {labels.testSound ?? 'Play test sound'}
                </button>
                <button
                  type="button"
                  className="xp-link"
                  onClick={() => {
                    setPopup(null)
                    openApp('settings', { initialTab: 'sounds' })
                  }}
                >
                  {labels.soundSettings ?? 'Sounds and Audio Devices'}
                </button>
              </>
            )}

            {popup === 'network' && (
              <>
                <div className="xp-row" style={{ marginBottom: 8 }}>
                  <XpIcon name="network" size={26} />
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {labels.localArea ?? 'Local Area Connection'}
                    </div>
                    <div>{online ? labels.connected ?? 'Connected' : labels.offline ?? 'Offline'}</div>
                  </div>
                </div>
                <div className="xp-muted xp-small" style={{ marginBottom: 8 }}>
                  {labels.networkHint ?? 'Status is reported by your browser.'}
                </div>
                <button
                  type="button"
                  className="xp-btn"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setPopup(null)
                    openApp('ie')
                  }}
                >
                  {labels.openBrowser ?? 'Open Internet Explorer'}
                </button>
              </>
            )}

            {popup === 'clock' && (
              <CalendarPopup
                now={now}
                month={month}
                setMonth={setMonth}
                locale={locale}
                labels={{
                  previousMonth: labels.previousMonth ?? 'Previous month',
                  nextMonth: labels.nextMonth ?? 'Next month',
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
