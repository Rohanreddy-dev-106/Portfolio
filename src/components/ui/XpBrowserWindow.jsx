import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import {
  BackIcon,
  ForwardIcon,
  GlobeIcon,
  GoArrowIcon,
  HistoryIcon,
  HomeIcon,
  MailIcon,
  PrintIcon,
  RefreshIcon,
  SearchIcon,
  StarIcon,
  StopIcon,
} from './xpIcons'
import { clampWindowPosition, clampRectDelta, trapTab } from './popupWindowUtils'
import styles from './XpBrowserWindow.module.css'

const ERROR_PAGE = '__error'
const LOAD_MS = 650

const escapeHtml = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
}

/**
 * Retro 80s/90s Internet Explorer–style window, matched to the site's paper/window system.
 * Props: pages [{id, slug, label, title}], baseAddress, onClose,
 * children as a render function: (pageId, navigate) => ReactNode
 */
export default function XpBrowserWindow({ pages, baseAddress, onClose, children }) {
  const { t } = useLanguage()
  const labels = t.browser
  const windowLabels = t.window

  const windowRef = useRef(null)
  const taskbarRef = useRef(null)
  const contentRef = useRef(null)
  const previouslyFocused = useRef(null)
  const dragState = useRef(null)
  const loadTimer = useRef(null)
  const statusTimer = useRef(null)
  const historyWrapRef = useRef(null)
  const historyMenuRef = useRef(null)

  const [history, setHistory] = useState(() => ({ stack: [pages[0].id], index: 0 }))
  const { stack: historyStack, index: historyIndex } = history
  const [errorAddress, setErrorAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [statusOverride, setStatusOverride] = useState('')
  const [minimized, setMinimized] = useState(false)
  const [maximized, setMaximized] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyPos, setHistoryPos] = useState(null)
  const [findOpen, setFindOpen] = useState(false)
  const [findQuery, setFindQuery] = useState('')
  const [favorite, setFavorite] = useState(false)
  const [addressInput, setAddressInput] = useState('')
  const [addressFocused, setAddressFocused] = useState(false)

  const pageById = useCallback(
    (id) => pages.find((page) => page.id === id) ?? null,
    [pages],
  )

  const addressFor = useCallback(
    (id) => {
      if (id === ERROR_PAGE) return errorAddress
      const page = pageById(id)
      return page ? `${baseAddress}/${page.slug}` : baseAddress
    },
    [baseAddress, errorAddress, pageById],
  )

  const currentId = historyStack[historyIndex]
  const currentPage = pageById(currentId)
  const currentAddress = addressFor(currentId)
  const currentTitle =
    currentId === ERROR_PAGE ? labels.cannotDisplayTitle : (currentPage?.title ?? '')
  const canGoBack = historyIndex > 0
  const canGoForward = historyIndex < historyStack.length - 1

  const flashStatus = useCallback((text) => {
    setStatusOverride(text)
    window.clearTimeout(statusTimer.current)
    statusTimer.current = window.setTimeout(() => setStatusOverride(''), 2400)
  }, [])

  const startLoading = useCallback(() => {
    setLoading(true)
    window.clearTimeout(loadTimer.current)
    loadTimer.current = window.setTimeout(() => setLoading(false), LOAD_MS)
  }, [])

  const stopLoading = useCallback(() => {
    window.clearTimeout(loadTimer.current)
    setLoading(false)
  }, [])

  const pushHistory = useCallback((id) => {
    setHistory((prev) => ({
      stack: [...prev.stack.slice(0, prev.index + 1), id],
      index: prev.index + 1,
    }))
  }, [])

  const navigate = useCallback(
    (id) => {
      setHistoryOpen(false)
      setFindOpen(false)
      if (id === currentId) {
        startLoading()
        return
      }
      pushHistory(id)
      startLoading()
    },
    [currentId, pushHistory, startLoading],
  )

  const goBack = useCallback(() => {
    if (!canGoBack) return
    setHistoryOpen(false)
    setHistory((prev) =>
      prev.index > 0 ? { ...prev, index: prev.index - 1 } : prev,
    )
    startLoading()
  }, [canGoBack, startLoading])

  const goForward = useCallback(() => {
    if (!canGoForward) return
    setHistoryOpen(false)
    setHistory((prev) =>
      prev.index < prev.stack.length - 1 ? { ...prev, index: prev.index + 1 } : prev,
    )
    startLoading()
  }, [canGoForward, startLoading])

  const jumpToHistory = useCallback(
    (position) => {
      setHistoryOpen(false)
      setHistory((prev) => ({ ...prev, index: position }))
      startLoading()
    },
    [startLoading],
  )

  const close = useCallback(() => onClose(), [onClose])

  /* ── Focus management ───────────────────────────────────────────── */
  useEffect(() => {
    previouslyFocused.current = document.activeElement
    windowRef.current?.focus()
    return () => {
      window.clearTimeout(loadTimer.current)
      window.clearTimeout(statusTimer.current)
      previouslyFocused.current?.focus?.()
    }
  }, [])

  /* ── Keep focus on the taskbar button when minimized ───────────── */
  useEffect(() => {
    if (minimized) taskbarRef.current?.focus()
  }, [minimized])

  /* ── Pull the window back on screen if the viewport shrinks ─────── */
  useEffect(() => {
    if (minimized || maximized) return undefined
    const onResize = () => {
      const rect = windowRef.current?.getBoundingClientRect()
      if (!rect) return
      const { dx, dy } = clampRectDelta(rect)
      if (dx || dy) setOffset((current) => ({ x: current.x + dx, y: current.y + dy }))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [minimized, maximized])

  /* ── Scroll lock (released while minimized) ─────────────────────── */
  useEffect(() => {
    if (minimized) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [minimized])

  /* ── Reset scroll on page change ────────────────────────────────── */
  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0
  }, [currentId])

  /* ── Keep address bar in sync (unless the user is typing in it) ─── */
  useEffect(() => {
    if (!addressFocused) setAddressInput(currentAddress)
  }, [currentAddress, addressFocused])

  /* ── Keyboard: Tab stays inside the modal, Esc closes layers ───── */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (minimized) return
      if (event.key === 'Tab') {
        trapTab(event, [windowRef.current, historyMenuRef.current])
        return
      }
      if (event.key === 'Escape') {
        if (historyOpen) setHistoryOpen(false)
        else if (findOpen) setFindOpen(false)
        else close()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [historyOpen, findOpen, close, minimized])

  /* ── History dropdown: fixed under its button (escapes the toolbar's
        horizontal-scroll clipping), closes on outside click/resize ── */
  const toggleHistory = useCallback(() => {
    if (historyOpen) {
      setHistoryOpen(false)
      return
    }
    const rect = historyWrapRef.current?.getBoundingClientRect()
    if (rect) {
      const left = Math.max(8, Math.min(rect.left, window.innerWidth - 238))
      setHistoryPos({ top: rect.bottom + 2, left })
    }
    setHistoryOpen(true)
  }, [historyOpen])

  useEffect(() => {
    if (!historyOpen) return undefined
    const onPointerDown = (event) => {
      if (historyWrapRef.current?.contains(event.target)) return
      if (historyMenuRef.current?.contains(event.target)) return
      setHistoryOpen(false)
    }
    const onResize = () => setHistoryOpen(false)
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('resize', onResize)
    }
  }, [historyOpen])

  /* ── Dragging by the title bar ──────────────────────────────────── */
  const handleTitlePointerDown = (event) => {
    if (maximized || event.button !== 0) return
    if (event.target.closest('button')) return
    setHistoryOpen(false)
    const rect = windowRef.current?.getBoundingClientRect()
    dragState.current = {
      startX: event.clientX,
      startY: event.clientY,
      baseX: offset.x,
      baseY: offset.y,
      startLeft: rect?.left ?? 0,
      startTop: rect?.top ?? 0,
      width: rect?.width ?? 0,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleTitlePointerMove = (event) => {
    const drag = dragState.current
    if (!drag) return
    const clamped = clampWindowPosition(
      drag.startLeft + (event.clientX - drag.startX),
      drag.startTop + (event.clientY - drag.startY),
      drag.width,
    )
    setOffset({
      x: drag.baseX + (clamped.left - drag.startLeft),
      y: drag.baseY + (clamped.top - drag.startTop),
    })
  }

  const endDrag = () => {
    dragState.current = null
  }

  const toggleMaximized = () => {
    setMaximized((current) => !current)
    setOffset({ x: 0, y: 0 })
  }

  /* ── Address bar ────────────────────────────────────────────────── */
  const submitAddress = (event) => {
    event.preventDefault()
    const value = addressInput.trim()
    const normalized = value.toLowerCase().replace(/\/+$/, '')
    const match =
      pages.find((page) => addressFor(page.id).toLowerCase().replace(/\/+$/, '') === normalized) ??
      pages.find((page) => page.id === normalized) ??
      pages.find((page) => page.label.toLowerCase() === normalized) ??
      pages.find(
        (page) =>
          (page.slug && normalized.endsWith(`/${page.slug}`)) ||
          page.label.toLowerCase().includes(normalized),
      )
    setAddressFocused(false)
    if (match) {
      navigate(match.id)
    } else {
      setErrorAddress(value || baseAddress)
      setHistoryOpen(false)
      setFindOpen(false)
      pushHistory(ERROR_PAGE)
      startLoading()
    }
  }

  /* ── Find on page ───────────────────────────────────────────────── */
  const findNext = (event) => {
    event.preventDefault()
    const query = findQuery.trim()
    if (!query) return
    const found = typeof window.find === 'function' ? window.find(query) : false
    flashStatus(`“${query}” — ${found ? labels.found : labels.notFound}`)
  }

  /* ── Favorites / mail / print ───────────────────────────────────── */
  const toggleFavorite = () => {
    setFavorite((current) => {
      flashStatus(current ? labels.removedFavorite : labels.addedFavorite)
      return !current
    })
  }

  const copyLink = async () => {
    await copyToClipboard(currentAddress)
    flashStatus(labels.linkCopied)
  }

  const printPage = () => {
    const node = contentRef.current
    if (!node) return
    const win = window.open('', '_blank', 'width=760,height=900')
    if (!win) return
    win.document.write(
      `<!doctype html><html><head><title>${escapeHtml(currentTitle)} - Internet Explorer</title>` +
        `<style>body{font-family:Georgia,serif;max-width:65ch;margin:40px auto;padding:0 20px;line-height:1.65;color:#221E13}` +
        `h1{font-size:24px}h2{font-size:18px}a{color:#1d4ed8}table{border-collapse:collapse}td,th{border:1px solid #999;padding:6px 10px}</style></head>` +
        `<body>${node.innerHTML}</body></html>`,
    )
    win.document.close()
    win.focus()
    win.print()
  }

  const statusText = loading
    ? `${labels.opening} ${currentAddress}`
    : statusOverride || labels.done

  if (minimized) {
    return (
      <button
        ref={taskbarRef}
        type="button"
        className={styles.taskbarBtn}
        onClick={() => {
          setMinimized(false)
          requestAnimationFrame(() => windowRef.current?.focus())
        }}
        aria-label={`${windowLabels.restore}: ${currentTitle}`}
      >
        <span className={styles.titleGlyph} aria-hidden="true" />
        {currentTitle} - Internet Explorer
      </button>
    )
  }

  return (
    <div
      className={styles.backdrop}
      onMouseDown={(event) => {
        // preventDefault stops the browser moving focus to <body> on
        // mousedown, which would undo the opener-focus restore on close.
        if (event.target === event.currentTarget) {
          event.preventDefault()
          close()
        }
      }}
    >
      <div
        ref={windowRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${currentTitle} - Internet Explorer`}
        className={`${styles.window} ${maximized ? styles.windowMaximized : ''}`}
        style={
          maximized
            ? undefined
            : {
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
              }
        }
      >
        {/* ── Retro title bar (matches the site window system) ── */}
        <div
          className={styles.titleBar}
          onPointerDown={handleTitlePointerDown}
          onPointerMove={handleTitlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDoubleClick={(event) => {
            if (!event.target.closest('button')) toggleMaximized()
          }}
        >
          <span className={styles.titleGlyph} aria-hidden="true" />
          <span className={styles.titleText}>{currentTitle} - Internet Explorer</span>
          <span className={styles.titleControls}>
            <button
              type="button"
              className={`${styles.titleBtn} ${styles.titleBtnMinMax}`}
              onClick={() => setMinimized(true)}
              aria-label={windowLabels.minimize}
              title={windowLabels.minimize}
            >
              –
            </button>
            <button
              type="button"
              className={`${styles.titleBtn} ${styles.titleBtnMinMax}`}
              onClick={toggleMaximized}
              aria-label={maximized ? windowLabels.restore : windowLabels.maximize}
              aria-pressed={maximized}
              title={maximized ? windowLabels.restore : windowLabels.maximize}
            >
              □
            </button>
            <button
              type="button"
              className={`${styles.titleBtn} ${styles.titleBtnClose}`}
              onClick={close}
              aria-label={windowLabels.close}
              title={windowLabels.close}
            >
              ×
            </button>
          </span>
        </div>

        {/* ── Toolbar ── */}
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.toolBtnBack}
            onClick={goBack}
            disabled={!canGoBack}
            aria-label={labels.back}
            title={labels.back}
          >
            <span className={styles.toolIconBack} aria-hidden="true">
              <BackIcon />
            </span>
            <span className={styles.toolLabel}>{labels.back}</span>
          </button>

          <button
            type="button"
            className={styles.toolBtn}
            onClick={goForward}
            disabled={!canGoForward}
            aria-label={labels.forward}
            title={labels.forward}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <ForwardIcon />
            </span>
            <span className={styles.toolLabel}>{labels.forward}</span>
          </button>

          <span className={styles.toolDivider} aria-hidden="true" />

          <button
            type="button"
            className={styles.toolBtn}
            onClick={stopLoading}
            disabled={!loading}
            aria-label={labels.stop}
            title={labels.stop}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <StopIcon />
            </span>
            <span className={styles.toolLabel}>{labels.stop}</span>
          </button>

          <button
            type="button"
            className={styles.toolBtn}
            onClick={startLoading}
            aria-label={labels.refresh}
            title={labels.refresh}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <RefreshIcon />
            </span>
            <span className={styles.toolLabel}>{labels.refresh}</span>
          </button>

          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => navigate(pages[0].id)}
            aria-label={labels.home}
            title={labels.home}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <HomeIcon />
            </span>
            <span className={styles.toolLabel}>{labels.home}</span>
          </button>

          <span className={styles.toolDivider} aria-hidden="true" />

          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => setFindOpen((open) => !open)}
            aria-pressed={findOpen}
            aria-label={labels.search}
            title={labels.search}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <SearchIcon />
            </span>
            <span className={styles.toolLabel}>{labels.search}</span>
          </button>

          <button
            type="button"
            className={styles.toolBtn}
            onClick={toggleFavorite}
            aria-pressed={favorite}
            aria-label={labels.favorites}
            title={labels.favorites}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <StarIcon filled={favorite} />
            </span>
            <span className={styles.toolLabel}>{labels.favorites}</span>
          </button>

          <span ref={historyWrapRef} className={styles.toolWrap}>
            <button
              type="button"
              className={styles.toolBtn}
              onClick={toggleHistory}
              aria-pressed={historyOpen}
              aria-haspopup="true"
              aria-expanded={historyOpen}
              aria-label={labels.history}
              title={labels.history}
            >
              <span className={styles.toolIcon} aria-hidden="true">
                <HistoryIcon />
              </span>
              <span className={styles.toolLabel}>{labels.history}</span>
            </button>
            {historyOpen &&
              historyPos &&
              createPortal(
                <div
                  ref={historyMenuRef}
                  className={styles.historyMenu}
                  style={{ top: historyPos.top, left: historyPos.left }}
                  role="menu"
                  aria-label={labels.history}
                >
                {historyStack.map((entryId, position) => {
                  const entryPage = pageById(entryId)
                  const entryLabel =
                    entryId === ERROR_PAGE
                      ? labels.cannotDisplayTitle
                      : (entryPage?.label ?? entryId)
                  return (
                    <button
                      key={`${entryId}-${position}`}
                      type="button"
                      role="menuitem"
                      className={`${styles.historyItem} ${position === historyIndex ? styles.historyItemCurrent : ''}`}
                      onClick={() => jumpToHistory(position)}
                      aria-current={position === historyIndex ? 'true' : undefined}
                    >
                      <span className={styles.historyMarker} aria-hidden="true">
                        {position === historyIndex ? '▸' : ''}
                      </span>
                      <span className={styles.historyLabel}>{entryLabel}</span>
                    </button>
                  )
                  })}
                </div>,
                document.body,
              )}
          </span>

          <button
            type="button"
            className={styles.toolBtn}
            onClick={copyLink}
            aria-label={labels.mail}
            title={labels.mail}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <MailIcon />
            </span>
            <span className={styles.toolLabel}>{labels.mail}</span>
          </button>

          <button
            type="button"
            className={styles.toolBtn}
            onClick={printPage}
            aria-label={labels.print}
            title={labels.print}
          >
            <span className={styles.toolIcon} aria-hidden="true">
              <PrintIcon />
            </span>
            <span className={styles.toolLabel}>{labels.print}</span>
          </button>
        </div>

        {/* ── Address bar ── */}
        <form className={styles.addressRow} onSubmit={submitAddress}>
          <label className={styles.addressLabel} htmlFor="xp-address-input">
            {labels.address}
          </label>
          <span className={styles.addressIcon} aria-hidden="true">
            <GlobeIcon />
          </span>
          <input
            id="xp-address-input"
            className={styles.addressInput}
            type="text"
            value={addressInput}
            onChange={(event) => setAddressInput(event.target.value)}
            onFocus={() => setAddressFocused(true)}
            onBlur={() => setAddressFocused(false)}
            aria-label={labels.address}
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" className={styles.goBtn} aria-label={labels.go} title={labels.go}>
            <span className={styles.goIcon} aria-hidden="true">
              <GoArrowIcon />
            </span>
            <span className={styles.goLabel}>{labels.go}</span>
          </button>
        </form>

        {/* ── Links bar ── */}
        <div className={styles.linksBar}>
          <span className={styles.linksLabel}>
            {labels.links} <span aria-hidden="true">»</span>
          </span>
          {pages.map((page) => (
            <button
              key={page.id}
              type="button"
              className={`${styles.linkBtn} ${page.id === currentId ? styles.linkBtnActive : ''}`}
              onClick={() => navigate(page.id)}
              aria-current={page.id === currentId ? 'page' : undefined}
            >
              {page.label}
            </button>
          ))}
        </div>

        {/* ── Find bar ── */}
        {findOpen && (
          <form className={styles.findBar} onSubmit={findNext}>
            <span className={styles.findIcon} aria-hidden="true">
              <SearchIcon />
            </span>
            <input
              className={styles.findInput}
              type="text"
              value={findQuery}
              onChange={(event) => setFindQuery(event.target.value)}
              placeholder={labels.findPlaceholder}
              aria-label={labels.findPlaceholder}
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className={styles.smallBtn}>
              {labels.findNext}
            </button>
            <button
              type="button"
              className={styles.smallBtn}
              onClick={() => setFindOpen(false)}
              aria-label={labels.closeFind}
              title={labels.closeFind}
            >
              ×
            </button>
          </form>
        )}

        {/* ── Page content ── */}
        <div className={styles.contentWrap}>
          <div ref={contentRef} className={styles.contentScroll}>
            {currentId === ERROR_PAGE ? (
              <div className={styles.errorPage}>
                <h1 className={styles.errorTitle}>{labels.cannotDisplayTitle}</h1>
                <p className={styles.errorBody}>{labels.cannotDisplayBody}</p>
                <p className={styles.errorAddress}>{errorAddress}</p>
                <button type="button" className={styles.errorBack} onClick={goBack}>
                  {labels.backToPrevious}
                </button>
              </div>
            ) : (
              children(currentId, navigate)
            )}
          </div>
        </div>

        {/* ── Status bar ── */}
        <div className={styles.statusBar}>
          <span className={styles.statusSeg}>
            <span className={styles.statusZoneIcon} aria-hidden="true">
              <GlobeIcon />
            </span>
            {labels.internetZone}
          </span>
          <span className={`${styles.statusSeg} ${styles.statusMessage}`} aria-live="polite">
            {statusText}
          </span>
          <span className={styles.statusSeg}>
            <span
              className={styles.progressTrack}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={loading ? 50 : 0}
              aria-label={labels.opening}
            >
              <span className={`${styles.progressFill} ${loading ? styles.progressFillActive : ''}`} />
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
