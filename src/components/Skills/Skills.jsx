import { useState } from 'react'
import { SKILL_CATEGORIES } from '../../data/portfolioData'
import { SKILL_DETAILS } from '../../data/skillDetails'
import { useLanguage } from '../../i18n/LanguageContext'
import RetroWindow from '../ui/RetroWindow'
import FolderIcon from '../ui/FolderIcon'
import SkillNotepad from './SkillNotepad'
import { FilePageIcon } from '../ui/xpIcons'
import styles from './Skills.module.css'

const EXTENSIONS = {
  Python: 'py',
  SQL: 'sql',
  Git: 'git',
  GitHub: 'md',
  'Jupyter Notebook': 'ipynb',
  Linux: 'sh',
  NumPy: 'py',
  Pandas: 'py',
  Matplotlib: 'py',
  Seaborn: 'py',
  'Scikit-learn': 'py',
  TensorFlow: 'py',
  OpenCV: 'py',
  LangChain: 'py',
  LangGraph: 'py',
  'Data Preprocessing': 'py',
  'Feature Engineering': 'py',
  'Model Training': 'py',
  'Model Evaluation': 'py',
  'Computer Vision': 'py',
  NLP: 'md',
  RAG: 'md',
  'AI Security': 'md',
  'Prompt Injection Defense': 'md',
  'LLM Guardrails': 'md',
}

const extensionOf = (skill) => EXTENSIONS[skill] || 'txt'

export default function Skills() {
  const { t, language } = useLanguage()
  const [activeKey, setActiveKey] = useState(SKILL_CATEGORIES[0].key)
  const [openSkill, setOpenSkill] = useState(null)
  const active = SKILL_CATEGORIES.find((category) => category.key === activeKey)

  const toggleFolder = (key) => {
    setActiveKey((current) => (current === key ? null : key))
  }

  const fileCount = (category) => `${category.items.length} ${t.skills.filesLabel}`

  const openDetail = openSkill
    ? SKILL_DETAILS[openSkill.categoryKey]?.[openSkill.skill]
    : null
  const localizedDetail = openDetail
    ? (openDetail[language] ?? openDetail.en)
    : null

  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <hr className="double-rule" />

        <div className={styles.body}>
          <div className="section-header">
            <span className="section-number">{t.skills.sectionNumber}</span>
            <h2 className="section-title">{t.skills.sectionTitle}</h2>
            <p className="section-intro">{t.skills.sectionIntro}</p>
          </div>

          <RetroWindow
            title={t.skills.explorerTitle}
            meta={t.skills.explorerPath}
            className={styles.explorer}
            bodyClassName={styles.windowBody}
          >
            <div className={styles.toolbar}>
              <span className={styles.toolbarView}>{t.skills.viewLabel}</span>
              <span className={styles.toolbarDivider} aria-hidden="true">
                |
              </span>
              <span>
                {SKILL_CATEGORIES.length} {t.skills.foldersLabel}
              </span>
              <span className={styles.toolbarReady}>
                <span className={styles.readyDot} aria-hidden="true" />
                {t.skills.ready}
              </span>
            </div>

            <div className={styles.folderGrid}>
              {SKILL_CATEGORIES.map((category) => {
                const isOpen = category.key === activeKey
                const label = t.skills.categories[category.key]

                return (
                  <button
                    key={category.key}
                    type="button"
                    className={`${styles.folderBtn} ${isOpen ? styles.folderOpen : ''}`}
                    onClick={() => toggleFolder(category.key)}
                    aria-expanded={isOpen}
                    aria-controls="skills-pane"
                    title={isOpen ? t.skills.closeFolder : t.skills.openFolder}
                  >
                    <FolderIcon open={isOpen} />
                    <span className={styles.folderName}>{label}</span>
                    <span className={styles.folderMeta}>{fileCount(category)}</span>
                  </button>
                )
              })}
            </div>

            <div id="skills-pane" className={styles.pane} aria-live="polite">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.key}
                  className={styles.paneInner}
                  hidden={category.key !== activeKey}
                >
                  <div className={styles.breadcrumb}>
                    <span className={styles.crumbPath}>
                      {t.skills.explorerPath}\{t.skills.categories[category.key]}
                    </span>
                    <span className={styles.crumbCount}>{fileCount(category)}</span>
                  </div>

                  <ul className={styles.fileGrid}>
                    {category.items.map((skill, index) => (
                      <li
                        key={skill}
                        className={styles.file}
                        style={{ '--i': index }}
                      >
                        <button
                          type="button"
                          className={styles.fileBtn}
                          onClick={() =>
                            setOpenSkill({ skill, categoryKey: category.key })
                          }
                          aria-label={`${t.skills.notepad.openInNotepad}: ${skill}`}
                          title={`${t.skills.notepad.openInNotepad}: ${skill}`}
                        >
                          <span className={styles.fileIcon} aria-hidden="true">
                            <FilePageIcon className={styles.filePageSvg} />
                            <span className={styles.fileExt}>{extensionOf(skill)}</span>
                          </span>
                          <span className={styles.fileName}>{skill}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <p className={styles.hint} hidden={!!active}>
                {t.skills.folderHint}
              </p>
            </div>

            <div className={styles.statusBar}>
              <span>
                {active
                  ? `${fileCount(active)} — ${t.skills.categories[active.key]}`
                  : t.skills.folderHint}
              </span>
              <span className={styles.statusPath}>{t.skills.explorerPath}</span>
            </div>
          </RetroWindow>
        </div>
      </div>

      {openSkill && (
        <SkillNotepad
          skill={openSkill.skill}
          extension={extensionOf(openSkill.skill)}
          categoryLabel={t.skills.categories[openSkill.categoryKey]}
          detail={localizedDetail}
          onClose={() => setOpenSkill(null)}
        />
      )}
    </section>
  )
}
