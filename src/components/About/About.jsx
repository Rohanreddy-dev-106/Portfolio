import { useLanguage } from '../../i18n/LanguageContext'
import RetroWindow from '../ui/RetroWindow'
import styles from './About.module.css'

export default function About() {
  const { t } = useLanguage()
  const { paragraphs } = t.about
  const wordCount = paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length

  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <hr className="double-rule" />

        <div className={styles.body}>
          <div className="section-header">
            <span className="section-number">{t.about.sectionNumber}</span>
            <h2 className="section-title">{t.about.sectionTitle}</h2>
          </div>

          <RetroWindow
            title={t.about.fileName}
            meta={t.about.meta}
            className={styles.window}
            bodyClassName={styles.windowBody}
            label={t.about.docTitle}
          >
            <div className={styles.document}>
              <div className={styles.menuBar} aria-hidden="true">
                {t.about.menus.map((item) => (
                  <span key={item} className={styles.menuItem}>
                    {item}
                  </span>
                ))}
              </div>

              <div
                className={styles.toolBar}
                role="toolbar"
                aria-label={t.about.toolbarLabel}
                aria-hidden="true"
              >
                <span className={styles.picker}>
                  <span className={styles.pickerValue}>{t.about.fontLabel}</span>
                  <span className={styles.pickerCaret} aria-hidden="true">
                    ▾
                  </span>
                </span>
                <span className={`${styles.picker} ${styles.sizePicker}`}>
                  <span className={styles.pickerValue}>{t.about.sizeLabel}</span>
                  <span className={styles.pickerCaret} aria-hidden="true">
                    ▾
                  </span>
                </span>

                <span className={styles.toolDivider} aria-hidden="true" />

                <span className={`${styles.toolBtn} ${styles.toolBold}`}>B</span>
                <span className={`${styles.toolBtn} ${styles.toolItalic}`}>I</span>
                <span className={`${styles.toolBtn} ${styles.toolUnderline}`}>U</span>

                <span className={styles.toolDivider} aria-hidden="true" />

                <span className={styles.toolBtn}>≡</span>
                <span className={styles.toolBtn}>☰</span>
                <span className={styles.toolBtn}>≣</span>

                <span className={styles.toolDivider} aria-hidden="true" />

                <span className={styles.toolBtn}>•</span>
                <span className={`${styles.toolBtn} ${styles.toolNumber}`}>1.</span>
              </div>

              <div className={styles.ruler} aria-hidden="true" />

              <div className={styles.docViewport}>
                <article
                  className={styles.page}
                  role="document"
                  aria-label={t.about.docTitle}
                >
                  <header className={styles.docHead}>
                    <span className={styles.docKicker}>{t.about.sectionNumber}</span>
                    <h3 className={styles.docTitle}>{t.about.docTitle}</h3>
                    <span className={styles.docByline}>{t.about.docByline}</span>
                  </header>

                  <div className={styles.prose}>
                    {paragraphs.map((para, index) => (
                      <p key={index} className={styles.para}>
                        {para}
                        {index === paragraphs.length - 1 && (
                          <span className={styles.caret} aria-hidden="true" />
                        )}
                      </p>
                    ))}
                  </div>
                </article>
              </div>

              <div className={styles.statusBar}>
                <span>
                  {t.about.pageLabel} 1 / 1
                </span>
                <span className={styles.statusWords}>
                  {wordCount} {t.about.wordsLabel}
                </span>
                <span className={styles.statusReadOnly}>{t.about.readOnly}</span>
              </div>
            </div>
          </RetroWindow>
        </div>
      </div>
    </section>
  )
}
