import { useEffect, useId, useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function RetroWindow({
  title,
  meta,
  children,
  className = '',
  bodyClassName = '',
  label,
  controls = true,
  onClose,
  defaultMaximized = false,
}) {
  const { t } = useLanguage()
  const labels = t.window
  const [minimized, setMinimized] = useState(false)
  const [maximized, setMaximized] = useState(defaultMaximized)
  const [closed, setClosed] = useState(false)
  const bodyId = useId()

  const handleClose = () => {
    if (onClose) onClose()
    else setClosed(true)
  }

  // While maximized the window covers the page: lock background scroll
  // (the window body scrolls internally) and let Esc restore it.
  useEffect(() => {
    if (!maximized || minimized || closed) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      // A modal popup on top of this window handles Escape itself.
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return
      setMaximized(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [maximized, minimized, closed])

  const handleBarDoubleClick = (event) => {
    if (!controls) return
    if (event.target.closest('button')) return
    setMaximized((current) => !current)
  }

  if (closed) {
    return (
      <div className={`window windowClosed ${className}`}>
        <div className="windowBar">
          <span className="windowTitle">
            {title} — {labels.closed}
          </span>
          <button
            type="button"
            className="windowRestore"
            onClick={() => setClosed(false)}
            aria-label={`${labels.reopen} ${title}`}
            title={`${labels.reopen} ${title}`}
          >
            {labels.reopen}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`window ${className}`}
      data-minimized={minimized}
      data-maximized={maximized}
    >
      <div className="windowBar" onDoubleClick={handleBarDoubleClick}>
        <span className="windowTitle">{title}</span>
        <span className="windowBarRight">
          {meta && <span className="windowBarMeta">{meta}</span>}
          {controls && (
            <span className="windowControls">
              <button
                type="button"
                className="windowCtrl"
                onClick={() => setMinimized((current) => !current)}
                aria-label={minimized ? labels.restore : labels.minimize}
                aria-pressed={minimized}
                title={minimized ? labels.restore : labels.minimize}
              >
                –
              </button>
              <button
                type="button"
                className="windowCtrl"
                onClick={() => setMaximized((current) => !current)}
                aria-label={maximized ? labels.restore : labels.maximize}
                aria-pressed={maximized}
                title={maximized ? labels.restore : labels.maximize}
              >
                □
              </button>
              <button
                type="button"
                className="windowCtrl windowCtrlClose"
                onClick={handleClose}
                aria-label={labels.close}
                title={labels.close}
              >
                ×
              </button>
            </span>
          )}
        </span>
      </div>

      <div
        className="windowBodyWrap"
        data-collapsed={minimized}
        inert={minimized ? '' : undefined}
      >
        <div className="windowBodyClip">
          <div id={bodyId} className={`windowBody ${bodyClassName}`} aria-label={label}>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
