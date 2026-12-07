import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import { skillToPlainText } from '../../data/skillDetails'
import styles from './SkillNotepad.module.css'
import { CopyIcon, PrintIcon, InfoIcon } from '../ui/xpIcons'

const ZOOM_STEPS = [80, 90, 100, 110, 125, 150]

const escapeHtml = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

export default function SkillNotepad({
  skill,
  extension,
  categoryLabel,
  detail,
  onClose,
}) {
  const { t, language } = useLanguage()
  const labels = t.skills.notepad
  const windowLabels = t.window

  const windowRef = useRef(null)
  const contentRef = useRef(null)
  const previouslyFocused = useRef(null)
  const dragState = useRef(null)

  const [minimized, setMinimized] = useState(false)
  const [maximized, setMaximized] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [openMenu, setOpenMenu] = useState(null)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [wrap, setWrap] = useState(true)
  const [zoomIndex, setZoomIndex] = useState(2)
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState(-1)

  const zoom = ZOOM_STEPS[zoomIndex]
  const appName = language === 'fr' ? 'Bloc-notes' : 'Notepad'
  const fileName = `${skill}.${extension}`

  const plainText = useMemo(() => {
    if (!detail) return ''
    return skillToPlainText(skill, detail, labels.headings)
  }, [detail, labels.headings, skill])

  // Reset the window when a different file is opened or the language switches.
  useEffect(() => {
    setActiveSection(-1)
    setOffset({ x: 0, y: 0 })
    setMaximized(false)
    setMinimized(false)
    setAboutOpen(false)
    setOpenMenu(null)
    if (contentRef.current) contentRef.current.scrollTop = 0
  }, [plainText])

  const wordCount = useMemo(
    () => plainText.trim().split(/\s+/).filter(Boolean).length,
    [plainText],
  )
  const readMinutes = Math.max(1, Math.round(wordCount / 180))

  const currentSectionLabel =
    activeSection === -1 ? labels.overview : labels.headings[activeSection]

  const close = useCallback(() => onClose(), [onClose])

  /* ── Focus management ───────────────────────────────────────────── */
  useEffect(() => {
    previouslyFocused.current = document.activeElement
    windowRef.current?.focus()
    return () => {
      previouslyFocused.current?.focus?.()
    }
  }, [])

  /* ── Scroll lock (released while minimized so the page stays usable) */
  useEffect(() => {
    if (minimized) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [minimized])

  /* ── Keyboard: Esc closes layers, Ctrl±/0 zooms ─────────────────── */
  useEffect(() => {
    const onKeyDown = (event) => {
      if (minimized) return
      if (event.key === 'Escape') {
        if (aboutOpen) setAboutOpen(false)
        else if (openMenu) setOpenMenu(null)
        else close()
        return
      }
      if ((event.ctrlKey || event.metaKey) && !event.altKey) {
        if (event.key === '+' || event.key === '=') {
          event.preventDefault()
          setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1))
        } else if (event.key === '-') {
          event.preventDefault()
          setZoomIndex((i) => Math.max(0, i - 1))
        } else if (event.key === '0') {
          event.preventDefault()
          setZoomIndex(2)
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [aboutOpen, openMenu, close, minimized])

  /* ── Dragging by the title bar ──────────────────────────────────── */
  const handleTitlePointerDown = (event) => {
    if (maximized || event.button !== 0) return
    if (event.target.closest('button')) return
    dragState.current = {
      startX: event.clientX,
      startY: event.clientY,
      baseX: offset.x,
      baseY: offset.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleTitlePointerMove = (event) => {
    const drag = dragState.current
    if (!drag) return
    const rect = windowRef.current?.getBoundingClientRect()
    const margin = 80
    let nextX = drag.baseX + (event.clientX - drag.startX)
    let nextY = drag.baseY + (event.clientY - drag.startY)
    if (rect) {
      const maxX = window.innerWidth / 2 - margin
      const maxY = window.innerHeight / 2 - margin
      nextX = Math.max(-maxX, Math.min(maxX, nextX))
      nextY = Math.max(-maxY, Math.min(maxY, nextY))
    }
    setOffset({ x: nextX, y: nextY })
  }

  const endDrag = () => {
    dragState.current = null
  }

  const toggleMaximized = () => {
    setMaximized((current) => !current)
    setOffset({ x: 0, y: 0 })
  }

  /* ── Copy / print ───────────────────────────────────────────────── */
  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(plainText)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = plainText
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.focus()
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setOpenMenu(null)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const printText = () => {
    setOpenMenu(null)
    const win = window.open('', '_blank', 'width=720,height=900')
    if (!win) return
    const body = plainText
      .split('\n')
      .map((line) => escapeHtml(line) || '&nbsp;')
      .join('<br/>')
    win.document.write(
      `<!doctype html><html><head><title>${escapeHtml(fileName)} — ${appName}</title>` +
        `<style>body{font-family:Georgia,serif;max-width:65ch;margin:40px auto;padding:0 20px;line-height:1.6;color:#221E13}h1{font-size:22px}</style></head>` +
        `<body><h1>${escapeHtml(fileName)}</h1>${body}</body></html>`,
    )
    win.document.close()
    win.focus()
    win.print()
  }

  /* ── Sidebar navigation + scrollspy ─────────────────────────────── */
  const scrollToSection = (index) => {
    setAboutOpen(false)
    const container = contentRef.current
    if (!container) return
    if (index === -1) {
      container.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = container.querySelector(`[data-section="${index}"]`)
    if (target) {
      container.scrollTo({ top: target.offsetTop - 12, behavior: 'smooth' })
    }
  }

  const handleContentScroll = () => {
    const container = contentRef.current
    if (!container) return
    const sections = container.querySelectorAll('[data-section]')
    let current = -1
    sections.forEach((section) => {
      if (section.offsetTop <= container.scrollTop + 90) {
        current = Number(section.dataset.section)
      }
    })
    setActiveSection(current)
  }

  const runMenuAction = (action) => {
    setOpenMenu(null)
    action()
  }

  const menus = [
    {
      id: 'file',
      label: labels.fileMenu,
      items: [
        { label: copied ? labels.copied : labels.copy, icon: <CopyIcon />, onSelect: copyText },
        { label: labels.print, icon: <PrintIcon />, onSelect: printText },
        { label: labels.aboutFile, icon: <InfoIcon />, onSelect: () => setAboutOpen(true) },
      ],
    },
    {
      id: 'view',
      label: labels.viewMenu,
      items: [
        {
          label: `${wrap ? '✓ ' : '　'}${labels.wordWrap}`,
          onSelect: () => setWrap((v) => !v),
        },
        {
          label: labels.zoomIn,
          onSelect: () => setZoomIndex((i) => Math.min(ZOOM_STEPS.length - 1, i + 1)),
          disabled: zoomIndex === ZOOM_STEPS.length - 1,
        },
        {
          label: labels.zoomOut,
          onSelect: () => setZoomIndex((i) => Math.max(0, i - 1)),
          disabled: zoomIndex === 0,
        },
        { label: labels.zoomReset, onSelect: () => setZoomIndex(2) },
      ],
    },
    {
      id: 'help',
      label: labels.helpMenu,
      items: [
        { label: labels.aboutFile, icon: <InfoIcon />, onSelect: () => setAboutOpen(true) },
      ],
    },
  ]

  if (minimized) {
    return (
      <button
        type="button"
        className={styles.taskbarBtn}
        onClick={() => {
          setMinimized(false)
          requestAnimationFrame(() => windowRef.current?.focus())
        }}
        aria-label={`${windowLabels.restore}: ${fileName}`}
      >
        <span className={styles.titleGlyph} aria-hidden="true" />
        {fileName} — {appName}
      </button>
    )
  }

  return (
    <div
      className={styles.backdrop}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div
        ref={windowRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${fileName} — ${appName}`}
        className={`${styles.window} ${maximized ? styles.windowMaximized : ''}`}
        data-minimized={minimized}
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
          <span className={styles.titleText}>
            {fileName} — {appName}
          </span>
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

        {/* ── Menu bar ── */}
        <div className={styles.menuBar}>
          {menus.map((menu) => (
            <div key={menu.id} className={styles.menuWrap}>
              <button
                type="button"
                className={`${styles.menuBtn} ${openMenu === menu.id ? styles.menuBtnOpen : ''}`}
                aria-haspopup="menu"
                aria-expanded={openMenu === menu.id}
                onClick={() => setOpenMenu(openMenu === menu.id ? null : menu.id)}
              >
                {menu.label}
              </button>
              {openMenu === menu.id && (
                <div className={styles.menuDropdown} role="menu">
                  {menu.items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      className={styles.menuItem}
                      disabled={item.disabled}
                      onClick={() => runMenuAction(item.onSelect)}
                    >
                      {item.icon && (
                        <span className={styles.menuItemIcon} aria-hidden="true">
                          {item.icon}
                        </span>
                      )}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <span className={styles.menuSpacer} />
          <button type="button" className={styles.menuAction} onClick={copyText}>
            <span className={styles.menuActionIcon} aria-hidden="true">
              <CopyIcon />
            </span>
            {copied ? labels.copied : labels.copy}
          </button>
        </div>

        {/* ── Body: side headings + document ── */}
        <div className={styles.body} style={{ '--note-zoom': zoom / 100 }}>
          <nav className={styles.sidebar} aria-label={labels.contents}>
            <p className={styles.sidebarTitle}>{labels.contents}</p>
            <button
              type="button"
              className={`${styles.sideItem} ${activeSection === -1 ? styles.sideItemActive : ''}`}
              onClick={() => scrollToSection(-1)}
            >
              <span className={styles.sideIndex}>§</span>
              {labels.overview}
            </button>
            {detail?.paragraphs.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`${styles.sideItem} ${activeSection === index ? styles.sideItemActive : ''}`}
                onClick={() => scrollToSection(index)}
                aria-current={activeSection === index ? 'true' : undefined}
              >
                <span className={styles.sideIndex}>{String(index + 1).padStart(2, '0')}</span>
                {labels.headings[index]}
              </button>
            ))}
          </nav>

          <div
            ref={contentRef}
            className={`${styles.content} ${wrap ? '' : styles.contentNoWrap}`}
            onScroll={handleContentScroll}
          >
            <article className={styles.article}>
              <p className={styles.docPath}>
                {t.skills.explorerPath}\{categoryLabel}\{fileName}
              </p>
              <h1 className={styles.docTitle}>{skill}</h1>
              {detail && <p className={styles.docSubtitle}>{detail.subtitle}</p>}
              <p className={styles.docMeta}>
                {wordCount} {labels.words} · {readMinutes} {labels.minRead} · {zoom}%
              </p>

              {detail?.paragraphs.map((paragraph, index) => (
                <section key={index} data-section={index} className={styles.docSection}>
                  <h2 className={styles.docHeading}>
                    <span className={styles.docHeadingIndex}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {labels.headings[index]}
                  </h2>
                  <p
                    className={`${styles.docParagraph} ${index === 0 ? styles.docParagraphFirst : ''}`}
                  >
                    {paragraph}
                  </p>
                </section>
              ))}

              <p className={styles.docFooter}>{labels.aboutText}</p>
            </article>
          </div>
        </div>

        {/* ── Status bar ── */}
        <div className={styles.statusBar}>
          <span className={styles.statusText}>
            {labels.contents}: {currentSectionLabel}
          </span>
          <span className={styles.statusText}>
            {wordCount} {labels.words} · {zoom}%
          </span>
        </div>

        {/* ── About dialog ── */}
        {aboutOpen && (
          <div className={styles.aboutOverlay}>
            <div className={styles.aboutBox} role="dialog" aria-label={labels.aboutFile}>
              <p className={styles.aboutTitle}>
                <span className={styles.aboutGlyph} aria-hidden="true" />
                {fileName} — {labels.aboutFile}
              </p>
              <p className={styles.aboutBody}>{labels.aboutText}</p>
              <p className={styles.aboutMeta}>
                {wordCount} {labels.words} · UTF-8
              </p>
              <button
                type="button"
                className={styles.aboutOk}
                onClick={() => setAboutOpen(false)}
                autoFocus
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
