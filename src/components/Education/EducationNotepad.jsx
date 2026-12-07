import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ACADEMIC_RECORDS } from '../../data/portfolioData'
import { useLanguage } from '../../i18n/LanguageContext'
import { formatDatePhrase, formatScore, formatYear } from '../../i18n/formatDate'
import { CopyIcon, PrintIcon, InfoIcon } from '../ui/xpIcons'
import { clampWindowPosition, clampRectDelta, trapTab } from '../ui/popupWindowUtils'
import baseStyles from '../Skills/SkillNotepad.module.css'
import styles from './EducationNotepad.module.css'

const ZOOM_STEPS = [80, 90, 100, 110, 125, 150]

const escapeHtml = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const filenameFor = (recordCopy) => `${recordCopy.short.replace(/\s+/g, '-')}.REC`
const fileNumber = (index) => String(index + 1).padStart(2, '0')

export default function EducationNotepad({ record, index, onClose, onSwitchRecord }) {
  const { t, language } = useLanguage()
  const labels = t.education.notepad
  const windowLabels = t.window
  const copy = t.education.records[record.id]

  const windowRef = useRef(null)
  const taskbarRef = useRef(null)
  const menuBarRef = useRef(null)
  const isFirstText = useRef(true)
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
  const filename = filenameFor(copy)
  const number = fileNumber(index)
  const status =
    record.status === 'expected' ? t.education.expected : t.education.completed
  const year = formatYear(record.year, language)
  const score = formatScore(record.score, language)
  const statusLine = formatDatePhrase(
    record.status === 'expected' ? t.education.expectedOn : t.education.completedOn,
    record.year,
    language,
  )

  const sections = [
    { index: 0, label: t.education.recordLabel },
    { index: 1, label: t.education.documentsLabel },
  ]

  const plainText = useMemo(() => {
    if (!copy) return ''
    const lines = [
      filename.toUpperCase(),
      copy.title,
      '',
      `${t.education.institutionLabel}: ${record.institution}`,
      `${t.education.programmeLabel}: ${copy.programme}`,
      `${t.education.locationLabel}: ${record.location}`,
      `${t.education.scoreLabel}: ${score}`,
      `${t.education.yearLabel}: ${year}`,
      `${t.education.statusLabel}: ${status}`,
      '',
      `${t.education.documentsLabel}: ${t.hero.resumeCta} (PDF)`,
    ]
    return lines.join('\n').trim()
  }, [copy, filename, record, score, status, t, year])

  // Reset the document (not the window chrome) when the text changes, so
  // position/maximized/zoom survive switching to a related record.
  useEffect(() => {
    setActiveSection(-1)
    setAboutOpen(false)
    setOpenMenu(null)
    if (contentRef.current) contentRef.current.scrollTop = 0
    if (isFirstText.current) {
      isFirstText.current = false
    } else if (document.activeElement === document.body) {
      // Focus was on an element the new document replaced (it dropped to
      // <body>); reclaim it. The body check avoids stealing focus on
      // mount, where the opener button legitimately holds focus.
      windowRef.current?.focus()
    }
  }, [plainText])

  const currentSectionLabel =
    activeSection === -1 ? t.education.overviewLabel : sections[activeSection].label

  const close = useCallback(() => onClose(), [onClose])

  /* ── Focus management ───────────────────────────────────────────── */
  useEffect(() => {
    previouslyFocused.current = document.activeElement
    windowRef.current?.focus()
    return () => {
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

  /* ── Close menus on outside click ───────────────────────────────── */
  useEffect(() => {
    if (!openMenu) return undefined
    const onPointerDown = (event) => {
      if (!menuBarRef.current?.contains(event.target)) setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [openMenu])

  /* ── Scroll lock (released while minimized) ─────────────────────── */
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
      if (event.key === 'Tab') {
        trapTab(event, [windowRef.current])
        return
      }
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
      `<!doctype html><html><head><title>${escapeHtml(filename)} — ${escapeHtml(appName)}</title>` +
        `<style>body{font-family:Georgia,serif;max-width:65ch;margin:40px auto;padding:0 20px;line-height:1.6;color:#221E13}h1{font-size:22px}</style></head>` +
        `<body><h1>${escapeHtml(filename)}</h1>${body}</body></html>`,
    )
    win.document.close()
    win.focus()
    win.print()
  }

  /* ── Sidebar navigation + scrollspy ─────────────────────────────── */
  const scrollToSection = (sectionIndex) => {
    setAboutOpen(false)
    const container = contentRef.current
    if (!container) return
    if (sectionIndex === -1) {
      container.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = container.querySelector(`[data-section="${sectionIndex}"]`)
    if (target) {
      container.scrollTo({ top: target.offsetTop - 12, behavior: 'smooth' })
    }
  }

  const handleContentScroll = () => {
    const container = contentRef.current
    if (!container) return
    const sectionEls = container.querySelectorAll('[data-section]')
    let current = -1
    sectionEls.forEach((section) => {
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

  if (!copy) return null

  const recordRows = [
    [t.education.institutionLabel, record.institution],
    [t.education.programmeLabel, copy.programme],
    [t.education.locationLabel, record.location],
    [t.education.scoreLabel, score],
    [t.education.yearLabel, year],
    [t.education.statusLabel, status],
  ]
  const relatedRecords = ACADEMIC_RECORDS.filter((other) => other.id !== record.id)

  if (minimized) {
    return (
      <button
        ref={taskbarRef}
        type="button"
        className={baseStyles.taskbarBtn}
        onClick={() => {
          setMinimized(false)
          requestAnimationFrame(() => windowRef.current?.focus())
        }}
        aria-label={`${windowLabels.restore}: ${filename}`}
      >
        <span className={baseStyles.titleGlyph} aria-hidden="true" />
        {filename} — {appName}
      </button>
    )
  }

  return (
    <div
      className={baseStyles.backdrop}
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
        aria-label={`${filename} — ${appName}`}
        className={`${baseStyles.window} ${maximized ? baseStyles.windowMaximized : ''}`}
        data-minimized={minimized}
        style={
          maximized
            ? undefined
            : {
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
              }
        }
      >
        {/* ── Retro title bar ── */}
        <div
          className={baseStyles.titleBar}
          onPointerDown={handleTitlePointerDown}
          onPointerMove={handleTitlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDoubleClick={(event) => {
            if (!event.target.closest('button')) toggleMaximized()
          }}
        >
          <span className={baseStyles.titleGlyph} aria-hidden="true" />
          <span className={baseStyles.titleText}>
            {filename} — {appName}
          </span>
          <span className={baseStyles.titleControls}>
            <button
              type="button"
              className={`${baseStyles.titleBtn} ${baseStyles.titleBtnMinMax}`}
              onClick={() => setMinimized(true)}
              aria-label={windowLabels.minimize}
              title={windowLabels.minimize}
            >
              –
            </button>
            <button
              type="button"
              className={`${baseStyles.titleBtn} ${baseStyles.titleBtnMinMax}`}
              onClick={toggleMaximized}
              aria-label={maximized ? windowLabels.restore : windowLabels.maximize}
              aria-pressed={maximized}
              title={maximized ? windowLabels.restore : windowLabels.maximize}
            >
              □
            </button>
            <button
              type="button"
              className={`${baseStyles.titleBtn} ${baseStyles.titleBtnClose}`}
              onClick={close}
              aria-label={windowLabels.close}
              title={windowLabels.close}
            >
              ×
            </button>
          </span>
        </div>

        {/* ── Menu bar ── */}
        <div ref={menuBarRef} className={baseStyles.menuBar}>
          {menus.map((menu) => (
            <div key={menu.id} className={baseStyles.menuWrap}>
              <button
                type="button"
                className={`${baseStyles.menuBtn} ${openMenu === menu.id ? baseStyles.menuBtnOpen : ''}`}
                aria-haspopup="menu"
                aria-expanded={openMenu === menu.id}
                onClick={() => setOpenMenu(openMenu === menu.id ? null : menu.id)}
              >
                {menu.label}
              </button>
              {openMenu === menu.id && (
                <div className={baseStyles.menuDropdown} role="menu">
                  {menu.items.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      className={baseStyles.menuItem}
                      disabled={item.disabled}
                      onClick={() => runMenuAction(item.onSelect)}
                    >
                      {item.icon && (
                        <span className={baseStyles.menuItemIcon} aria-hidden="true">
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
          <span className={baseStyles.menuSpacer} />
          <button type="button" className={baseStyles.menuAction} onClick={copyText}>
            <span className={baseStyles.menuActionIcon} aria-hidden="true">
              <CopyIcon />
            </span>
            {copied ? labels.copied : labels.copy}
          </button>
        </div>

        {/* ── Body: side headings + document ── */}
        <div className={baseStyles.body} style={{ '--note-zoom': zoom / 100 }}>
          <nav className={baseStyles.sidebar} aria-label={labels.contents}>
            <p className={baseStyles.sidebarTitle}>{labels.contents}</p>
            <button
              type="button"
              className={`${baseStyles.sideItem} ${activeSection === -1 ? baseStyles.sideItemActive : ''}`}
              onClick={() => scrollToSection(-1)}
            >
              <span className={baseStyles.sideIndex}>§</span>
              {t.education.overviewLabel}
            </button>
            {sections.map((section) => (
              <button
                key={section.index}
                type="button"
                className={`${baseStyles.sideItem} ${activeSection === section.index ? baseStyles.sideItemActive : ''}`}
                onClick={() => scrollToSection(section.index)}
                aria-current={activeSection === section.index ? 'true' : undefined}
              >
                <span className={baseStyles.sideIndex}>
                  {String(section.index + 1).padStart(2, '0')}
                </span>
                {section.label}
              </button>
            ))}
          </nav>

          <div
            ref={contentRef}
            className={`${baseStyles.content} ${wrap ? '' : baseStyles.contentNoWrap}`}
            onScroll={handleContentScroll}
          >
            <article className={baseStyles.article}>
              <p className={baseStyles.docPath}>
                {t.education.explorerPath}\{filename} — {t.education.fileLabel} {number}
              </p>

              <div className={styles.overviewLayout}>
                <div className={styles.overviewMain}>
                  <h1 className={baseStyles.docTitle}>{copy.title}</h1>
                  <p className={baseStyles.docSubtitle}>
                    {record.institution} · {record.location}
                  </p>
                  <p className={styles.lead}>{copy.programme}</p>
                  <p className={baseStyles.docMeta}>{statusLine}</p>
                </div>
                <aside className={styles.seal} aria-hidden="true">
                  <span className={styles.sealLabel}>{t.education.resultStamp}</span>
                  <strong className={styles.sealScore}>{score}</strong>
                  <span className={styles.sealUnit}>{t.education.scoreLabel}</span>
                  <span className={styles.sealYear}>{year}</span>
                </aside>
              </div>

              <section className={baseStyles.docSection} data-section="0">
                <h2 className={baseStyles.docHeading}>
                  <span className={baseStyles.docHeadingIndex}>01</span>
                  {t.education.recordLabel}
                </h2>
                <dl className={styles.metaTable}>
                  {recordRows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className={baseStyles.docSection} data-section="1">
                <h2 className={baseStyles.docHeading}>
                  <span className={baseStyles.docHeadingIndex}>02</span>
                  {t.education.documentsLabel}
                </h2>
                <div className={styles.docRow}>
                  <a className={styles.docLinkBtn} href="/mycv.pdf" download>
                    {t.hero.resumeCta} (PDF)
                  </a>
                  <span className={styles.docNote}>
                    {t.education.explorerPath}\{filename}
                  </span>
                </div>

                <h3 className={styles.subHeading}>{t.education.relatedLabel}</h3>
                <ul className={styles.relatedList}>
                  {relatedRecords.map((other) => {
                    const otherCopy = t.education.records[other.id]
                    return (
                      <li key={other.id}>
                        <button
                          type="button"
                          className={styles.relatedBtn}
                          onClick={() => onSwitchRecord?.(other.id)}
                        >
                          {otherCopy.title} — {filenameFor(otherCopy)}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </section>

              <p className={baseStyles.docFooter}>{labels.aboutText}</p>
            </article>
          </div>
        </div>

        {/* ── Status bar ── */}
        <div className={baseStyles.statusBar}>
          <span className={baseStyles.statusText}>
            {labels.contents}: {currentSectionLabel}
          </span>
          <span className={baseStyles.statusText}>
            {score} {t.education.scoreLabel} · {year} · {zoom}%
          </span>
        </div>

        {/* ── About dialog ── */}
        {aboutOpen && (
          <div className={baseStyles.aboutOverlay}>
            <div className={baseStyles.aboutBox} role="dialog" aria-label={labels.aboutFile}>
              <p className={baseStyles.aboutTitle}>
                <span className={baseStyles.aboutGlyph} aria-hidden="true" />
                {filename} — {labels.aboutFile}
              </p>
              <p className={baseStyles.aboutBody}>{labels.aboutText}</p>
              <p className={baseStyles.aboutMeta}>
                {t.education.scoreLabel} {score} · {year} · UTF-8
              </p>
              <button
                type="button"
                className={baseStyles.aboutOk}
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
