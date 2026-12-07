import { useState } from 'react'
import { ACADEMIC_RECORDS } from '../../data/portfolioData'
import { useLanguage } from '../../i18n/LanguageContext'
import { formatYear } from '../../i18n/formatDate'
import RetroWindow from '../ui/RetroWindow'
import FolderIcon from '../ui/FolderIcon'
import { FilePageIcon } from '../ui/xpIcons'
import EducationNotepad from './EducationNotepad'
import styles from './Education.module.css'

const fileNumber = (index) => String(index + 1).padStart(2, '0')
const fileNameFor = (copy) => `${copy.short.replace(/\s+/g, '-')}.REC`

export default function Education() {
  const { t, language } = useLanguage()
  const [activeId, setActiveId] = useState(null)
  const [openId, setOpenId] = useState(null)
  const active = ACADEMIC_RECORDS.find((record) => record.id === activeId)
  const openIndex = ACADEMIC_RECORDS.findIndex((record) => record.id === openId)
  const openRecord = openIndex >= 0 ? ACADEMIC_RECORDS[openIndex] : null

  const toggleFolder = (id) => {
    setActiveId((current) => (current === id ? null : id))
  }

  const switchRecord = (id) => {
    setActiveId(id)
    setOpenId(id)
  }

  return (
    <section id="education" className={styles.section}>
      <div className="container">
        <hr className="double-rule" />

        <div className={styles.body}>
          <div className="section-header">
            <span className="section-number">{t.education.sectionNumber}</span>
            <h2 className="section-title">{t.education.sectionTitle}</h2>
            <p className="section-intro">{t.education.sectionIntro}</p>
          </div>

          <RetroWindow
            title={t.education.explorerTitle}
            meta={t.education.explorerMeta}
            className={styles.explorer}
            bodyClassName={styles.windowBody}
          >
            <div className={styles.toolbar}>
              <span className={styles.toolbarView}>{t.education.viewLabel}</span>
              <span className={styles.toolbarDivider} aria-hidden="true">
                |
              </span>
              <span>
                {ACADEMIC_RECORDS.length} {t.education.foldersLabel}
              </span>
              <span className={styles.toolbarReady}>
                <span className={styles.readyDot} aria-hidden="true" />
                {t.education.ready}
              </span>
            </div>

            <div className={styles.folderGrid}>
              {ACADEMIC_RECORDS.map((record, index) => {
                const isOpen = record.id === activeId
                const copy = t.education.records[record.id]

                return (
                  <button
                    key={record.id}
                    type="button"
                    className={`${styles.folderBtn} ${isOpen ? styles.folderOpen : ''}`}
                    onClick={() => toggleFolder(record.id)}
                    onDoubleClick={() => {
                      setActiveId(record.id)
                      setOpenId(record.id)
                    }}
                    aria-expanded={isOpen}
                    aria-controls="education-pane"
                    title={isOpen ? t.education.closeCta : t.education.openCta}
                  >
                    <FolderIcon open={isOpen} />
                    <span className={styles.folderName}>{copy.title}</span>
                    <span className={styles.folderMeta}>
                      {record.location} · {formatYear(record.year, language)}
                    </span>
                    <span className={styles.folderFile}>
                      {t.education.fileLabel} {fileNumber(index)}
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              id="education-pane"
              className={styles.pane}
              data-empty={!active}
              aria-live="polite"
            >
              {!active ? (
                <p className={styles.hint}>{t.education.folderHint}</p>
              ) : (
                <div key={active.id} className={styles.paneInner}>
                  <div className={styles.breadcrumb}>
                    <span className={styles.crumbPath}>
                      {t.education.explorerPath}\
                      {t.education.records[active.id].title}
                    </span>
                    <span className={styles.crumbCount}>
                      1 {t.education.filesLabel}
                    </span>
                  </div>

                  <ul className={styles.fileGrid}>
                    <li className={styles.file}>
                      <button
                        type="button"
                        className={styles.fileBtn}
                        onClick={() => setOpenId(active.id)}
                        aria-label={`${t.education.openInBrowser}: ${t.education.records[active.id].title}`}
                        title={`${t.education.openInBrowser}: ${t.education.records[active.id].title}`}
                      >
                        <span className={styles.fileIcon} aria-hidden="true">
                          <FilePageIcon className={styles.filePageSvg} />
                          <span className={styles.fileExt}>rec</span>
                        </span>
                        <span className={styles.fileName}>
                          {fileNameFor(t.education.records[active.id])}
                        </span>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className={styles.statusBar}>
              <span>
                {active
                  ? `${fileNameFor(t.education.records[active.id])} — ${t.education.records[active.id].title} · ${t.education.openInBrowser}`
                  : `${ACADEMIC_RECORDS.length} ${t.education.foldersLabel}`}
              </span>
              <span className={styles.statusPath}>{t.education.explorerPath}</span>
            </div>
          </RetroWindow>
        </div>
      </div>

      {openRecord && (
        // No key remount on switch: keeps window state (position, maximized, zoom).
        <EducationNotepad
          record={openRecord}
          index={openIndex}
          onClose={() => setOpenId(null)}
          onSwitchRecord={switchRecord}
        />
      )}
    </section>
  )
}
