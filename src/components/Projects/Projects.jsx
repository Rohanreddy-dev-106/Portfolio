import { useState } from 'react'
import { PROJECTS_META } from '../../data/portfolioData'
import { useLanguage } from '../../i18n/LanguageContext'
import { formatYear } from '../../i18n/formatDate'
import RetroWindow from '../ui/RetroWindow'
import FolderIcon from '../ui/FolderIcon'
import { FilePageIcon } from '../ui/xpIcons'
import ProjectBrowser from './ProjectBrowser'
import styles from './Projects.module.css'

const fileNumber = (index) => String(index + 1).padStart(2, '0')

export default function Projects() {
  const { t, language } = useLanguage()
  const [activeId, setActiveId] = useState(null)
  const [openId, setOpenId] = useState(null)
  const active = PROJECTS_META.find((meta) => meta.id === activeId)
  const openIndex = PROJECTS_META.findIndex((meta) => meta.id === openId)
  const openMeta = openIndex >= 0 ? PROJECTS_META[openIndex] : null

  const toggleFolder = (id) => {
    setActiveId((current) => (current === id ? null : id))
  }

  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <hr className="double-rule" />

        <div className={styles.body}>
          <div className="section-header">
            <span className="section-number">{t.projects.sectionNumber}</span>
            <h2 className="section-title">{t.projects.sectionTitle}</h2>
            <p className="section-intro">{t.projects.sectionIntro}</p>
          </div>

          <RetroWindow
            title={t.projects.explorerTitle}
            meta={t.projects.explorerPath}
            className={styles.explorer}
            bodyClassName={styles.windowBody}
          >
            <div className={styles.toolbar}>
              <span className={styles.toolbarView}>{t.projects.viewLabel}</span>
              <span className={styles.toolbarDivider} aria-hidden="true">
                |
              </span>
              <span>
                {PROJECTS_META.length} {t.projects.foldersLabel}
              </span>
              <span className={styles.toolbarReady}>
                <span className={styles.readyDot} aria-hidden="true" />
                {t.projects.ready}
              </span>
            </div>

            <div className={styles.folderGrid}>
              {PROJECTS_META.map((meta, index) => {
                const isOpen = meta.id === activeId
                const category = t.projects.categories[meta.id] || meta.category

                return (
                  <button
                    key={meta.id}
                    type="button"
                    className={`${styles.folderBtn} ${isOpen ? styles.folderOpen : ''}`}
                    onClick={() => toggleFolder(meta.id)}
                    onDoubleClick={() => {
                      setActiveId(meta.id)
                      setOpenId(meta.id)
                    }}
                    aria-expanded={isOpen}
                    aria-controls="projects-pane"
                    title={isOpen ? t.projects.closeCta : t.projects.openCta}
                  >
                    <FolderIcon open={isOpen} />
                    <span className={styles.folderName}>{meta.name}</span>
                    <span className={styles.folderMeta}>
                      {category} · {formatYear(meta.year, language)}
                    </span>
                    <span className={styles.folderFile}>
                      {t.projects.fileLabel} {fileNumber(index)}
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              id="projects-pane"
              className={styles.pane}
              data-empty={!active}
              aria-live="polite"
            >
              {!active ? (
                <p className={styles.hint}>{t.projects.folderHint}</p>
              ) : (
                <div key={active.id} className={styles.paneInner}>
                  <div className={styles.breadcrumb}>
                    <span className={styles.crumbPath}>
                      {t.projects.explorerPath}\{active.name}
                    </span>
                    <span className={styles.crumbCount}>
                      1 {t.projects.filesLabel}
                    </span>
                  </div>

                  <ul className={styles.fileGrid}>
                    <li className={styles.file}>
                      <button
                        type="button"
                        className={styles.fileBtn}
                        onClick={() => setOpenId(active.id)}
                        aria-label={`${t.projects.openInBrowser}: ${active.name}`}
                        title={`${t.projects.openInBrowser}: ${active.name}`}
                      >
                        <span className={styles.fileIcon} aria-hidden="true">
                          <FilePageIcon className={styles.filePageSvg} />
                          <span className={styles.fileExt}>htm</span>
                        </span>
                        <span className={styles.fileName}>{active.name}.htm</span>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <div className={styles.statusBar}>
              <span>
                {active
                  ? `${active.name}.htm — 1 ${t.projects.filesLabel} · ${t.projects.openInBrowser}`
                  : `${PROJECTS_META.length} ${t.projects.foldersLabel}`}
              </span>
              <span className={styles.statusPath}>{t.projects.explorerPath}</span>
            </div>
          </RetroWindow>
        </div>
      </div>

      {openMeta && (
        <ProjectBrowser
          meta={openMeta}
          index={openIndex}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  )
}
