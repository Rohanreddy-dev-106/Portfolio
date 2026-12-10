import { Component, Suspense, useEffect, useRef, useState } from 'react'
import XpIcon from './icons/XpIcon'
import { APPS, getAppTitle } from './appRegistry'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from './WindowManager'
import { playSound } from './audio'

const MIN_WIDTH = 320
const MIN_HEIGHT = 220

class WindowErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <div className="xp-app-error">{this.props.message}</div>
    }
    return this.props.children
  }
}

function clampRect(rect) {
  const maxX = Math.max(0, window.innerWidth - rect.width)
  const maxY = Math.max(0, window.innerHeight - 40 - rect.height)
  return {
    ...rect,
    x: Math.min(Math.max(0, rect.x), maxX),
    y: Math.min(Math.max(0, rect.y), maxY),
  }
}

export default function ApplicationWindow({ win }) {
  const { t } = useLanguage()
  const {
    activeId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximize,
    setWindowRect,
  } = useWindows()

  const windowRef = useRef(null)
  const dragRef = useRef(null)
  const resizeRef = useRef(null)
  const [snapPreview, setSnapPreview] = useState(null)
  const active = activeId === win.id
  const app = APPS[win.appId]
  const title = win.title || getAppTitle(t, win.appId)
  const AppComponent = app?.component
  const minimized = win.minimized
  const maximized = win.maximized

  useEffect(() => {
    if (active && !minimized) {
      windowRef.current?.focus({ preventScroll: true })
    }
  }, [active, minimized])

  if (minimized) return null

  /* ── Dragging ─────────────────────────────────────────────── */
  const onTitlePointerDown = (event) => {
    focusWindow(win.id)
    if (event.button !== 0 || maximized) return
    if (event.target.closest('button')) return
    const node = windowRef.current
    if (!node) return
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      rect: { x: win.x, y: win.y, width: win.width, height: win.height },
      moved: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onTitlePointerMove = (event) => {
    const drag = dragRef.current
    const node = windowRef.current
    if (!drag || !node) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return
    drag.moved = true

    const nextX = drag.rect.x + dx
    const nextY = drag.rect.y + dy
    node.style.left = `${nextX}px`
    node.style.top = `${nextY}px`

    const zone =
      event.clientY <= 6
        ? 'maximize'
        : event.clientX <= 6
          ? 'left'
          : event.clientX >= window.innerWidth - 6
            ? 'right'
            : null
    setSnapPreview((current) => (current === zone ? current : zone))
  }

  const onTitlePointerUp = (event) => {
    const drag = dragRef.current
    const node = windowRef.current
    dragRef.current = null
    if (!drag || !node) {
      setSnapPreview(null)
      return
    }
    event.currentTarget.releasePointerCapture?.(event.pointerId)
    if (!drag.moved) {
      setSnapPreview(null)
      return
    }

    const movedRect = {
      x: parseFloat(node.style.left) || win.x,
      y: parseFloat(node.style.top) || win.y,
      width: win.width,
      height: win.height,
    }

    if (snapPreview === 'maximize') {
      if (!maximized) toggleMaximize(win.id)
    } else if (snapPreview === 'left' || snapPreview === 'right') {
      const half = Math.floor(window.innerWidth / 2)
      setWindowRect(win.id, {
        x: snapPreview === 'left' ? 0 : half,
        y: 0,
        width: half,
        height: window.innerHeight - 40,
      })
    } else {
      setWindowRect(win.id, clampRect(movedRect))
    }
    setSnapPreview(null)
  }

  /* ── Resizing ────────────────────────────────────────────── */
  const onResizePointerDown = (event, direction) => {
    if (maximized) return
    event.preventDefault()
    event.stopPropagation()
    focusWindow(win.id)
    const node = windowRef.current
    if (!node) return
    resizeRef.current = {
      direction,
      startX: event.clientX,
      startY: event.clientY,
      rect: { x: win.x, y: win.y, width: win.width, height: win.height },
    }
    node.setPointerCapture(event.pointerId)
  }

  const onWindowPointerMove = (event) => {
    const resize = resizeRef.current
    const node = windowRef.current
    if (!resize || !node) return
    const dx = event.clientX - resize.startX
    const dy = event.clientY - resize.startY
    let { x, y, width, height } = resize.rect
    const dir = resize.direction

    if (dir.includes('e')) width = Math.max(MIN_WIDTH, resize.rect.width + dx)
    if (dir.includes('s')) height = Math.max(MIN_HEIGHT, resize.rect.height + dy)
    if (dir.includes('w')) {
      width = Math.max(MIN_WIDTH, resize.rect.width - dx)
      x = resize.rect.x + (resize.rect.width - width)
    }
    if (dir.includes('n')) {
      height = Math.max(MIN_HEIGHT, resize.rect.height - dy)
      y = resize.rect.y + (resize.rect.height - height)
    }

    node.style.left = `${x}px`
    node.style.top = `${y}px`
    node.style.width = `${width}px`
    node.style.height = `${height}px`
  }

  const onWindowPointerUp = (event) => {
    const resize = resizeRef.current
    const node = windowRef.current
    resizeRef.current = null
    if (!resize || !node) return
    node.releasePointerCapture?.(event.pointerId)
    setWindowRect(win.id, {
      x: parseFloat(node.style.left) || win.x,
      y: parseFloat(node.style.top) || win.y,
      width: parseFloat(node.style.width) || win.width,
      height: parseFloat(node.style.height) || win.height,
    })
  }

  const onTitleDoubleClick = (event) => {
    if (event.target.closest('button')) return
    toggleMaximize(win.id)
  }

  const onMinimize = () => {
    playSound('minimize')
    minimizeWindow(win.id)
  }

  const onMaximize = () => {
    playSound('restore')
    toggleMaximize(win.id)
  }

  const onClose = () => {
    playSound('close')
    closeWindow(win.id)
  }

  const style = {
    zIndex: win.z,
    ...(maximized
      ? {}
      : { left: win.x, top: win.y, width: win.width, height: win.height }),
  }

  return (
    <>
      {snapPreview && (
        <div
          className={`snap-preview snap-${snapPreview}`}
          aria-hidden="true"
          style={
            snapPreview === 'maximize'
              ? { left: 0, top: 0, width: '100%', height: 'calc(100% - 0px)' }
              : snapPreview === 'left'
                ? { left: 0, top: 0, width: '50%', height: '100%' }
                : { left: '50%', top: 0, width: '50%', height: '100%' }
          }
        />
      )}
      <section
        ref={windowRef}
        className={`xp-window ${active ? 'is-active' : ''} ${maximized ? 'is-maximized' : ''}`}
        style={style}
        role="dialog"
        aria-label={title}
        tabIndex={-1}
        data-window-id={win.id}
        onPointerDown={() => focusWindow(win.id)}
        onPointerMove={onWindowPointerMove}
        onPointerUp={onWindowPointerUp}
        onPointerCancel={onWindowPointerUp}
      >
        <header
          className="xp-titlebar"
          onPointerDown={onTitlePointerDown}
          onPointerMove={onTitlePointerMove}
          onPointerUp={onTitlePointerUp}
          onPointerCancel={onTitlePointerUp}
          onDoubleClick={onTitleDoubleClick}
        >
          <XpIcon name={win.icon} size={16} className="xp-titlebar-icon" />
          <span className="xp-titlebar-title">{title}</span>
          <span className="xp-titlebar-controls">
            <button
              type="button"
              className="xp-title-btn"
              onClick={onMinimize}
              aria-label={t.window.minimize}
              title={t.window.minimize}
            >
              <span aria-hidden="true" className="xp-title-glyph xp-title-glyph-min" />
            </button>
            <button
              type="button"
              className="xp-title-btn"
              onClick={onMaximize}
              aria-label={maximized ? t.window.restore : t.window.maximize}
              title={maximized ? t.window.restore : t.window.maximize}
            >
              <span
                aria-hidden="true"
                className={`xp-title-glyph ${maximized ? 'xp-title-glyph-restore' : 'xp-title-glyph-max'}`}
              />
            </button>
            <button
              type="button"
              className="xp-title-btn xp-title-btn-close"
              onClick={onClose}
              aria-label={t.window.close}
              title={t.window.close}
            >
              <span aria-hidden="true" className="xp-title-glyph xp-title-glyph-close" />
            </button>
          </span>
        </header>

        <div className="xp-window-body">
          <WindowErrorBoundary message={t.xp?.errors?.appFailed ?? 'This application failed to load.'}>
            <Suspense
              fallback={
                <div className="xp-app-loading">
                  <span className="xp-app-loading-bar" aria-hidden="true" />
                  <span>{t.xp?.errors?.loadingApp ?? 'Loading…'}</span>
                </div>
              }
            >
              {AppComponent ? <AppComponent windowId={win.id} {...win.props} /> : null}
            </Suspense>
          </WindowErrorBoundary>
        </div>

        {!maximized && (
          <>
            {['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map((direction) => (
              <span
                key={direction}
                className={`xp-resize-handle xp-resize-${direction}`}
                onPointerDown={(event) => onResizePointerDown(event, direction)}
                aria-hidden="true"
              />
            ))}
          </>
        )}
      </section>
    </>
  )
}
