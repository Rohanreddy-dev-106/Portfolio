import { useLanguage } from '../../i18n/LanguageContext'
import { formatYear } from '../../i18n/formatDate'
import XpBrowserWindow from '../ui/XpBrowserWindow'
import ProjectMock from './ProjectMock'
import styles from './ProjectBrowser.module.css'

const fileNumber = (index) => String(index + 1).padStart(2, '0')

/** Split a long report string into ~3-sentence paragraphs for the web page. */
const splitParagraphs = (text) => {
  const sentences =
    text.match(/[^.!?]+[.!?]+["']?\s*/g)?.map((sentence) => sentence.trim()) ?? [text]
  const paragraphs = []
  for (let i = 0; i < sentences.length; i += 3) {
    paragraphs.push(sentences.slice(i, i + 3).join(' '))
  }
  return paragraphs
}

export default function ProjectBrowser({ meta, index, onClose }) {
  const { t, language } = useLanguage()
  const report = t.projects.reports[meta.id]

  if (!report) return null

  const number = fileNumber(index)
  const category = t.projects.categories[meta.id] || meta.category
  const metric = t.projects.metrics[meta.id] || meta.metric
  const year = formatYear(meta.year, language)
  const fileName = `${meta.name}.htm`

  const pages = [
    { id: 'overview', slug: '', label: t.projects.overviewLabel, title: meta.name },
    {
      id: 'problem',
      slug: 'problem',
      label: t.projects.problemLabel,
      title: `${meta.name} — ${t.projects.problemLabel}`,
    },
    {
      id: 'solution',
      slug: 'solution',
      label: t.projects.solutionLabel,
      title: `${meta.name} — ${t.projects.solutionLabel}`,
    },
    {
      id: 'stack',
      slug: 'stack',
      label: t.projects.stackLabel,
      title: `${meta.name} — ${t.projects.stackLabel}`,
    },
    {
      id: 'demo',
      slug: 'demo',
      label: t.projects.demoLabel,
      title: `${meta.name} — ${t.projects.demoLabel}`,
    },
  ]

  const backToIndex = (navigate) => (
    <button type="button" className={styles.webLink} onClick={() => navigate('overview')}>
      ← {t.projects.overviewLabel}
    </button>
  )

  const renderPage = (pageId, navigate) => {
    if (pageId === 'problem' || pageId === 'solution') {
      const text = pageId === 'problem' ? report.problem : report.solution
      return (
        <div className={styles.page}>
          <h1 className={styles.pageHeading}>
            {pageId === 'problem' ? t.projects.problemLabel : t.projects.solutionLabel}
          </h1>
          {splitParagraphs(text).map((paragraph, i) => (
            <p
              key={i}
              className={`${styles.paragraph} ${i === 0 ? styles.paragraphFirst : ''}`}
            >
              {paragraph}
            </p>
          ))}
          {backToIndex(navigate)}
        </div>
      )
    }

    if (pageId === 'stack') {
      return (
        <div className={styles.page}>
          <h1 className={styles.pageHeading}>{t.projects.stackLabel}</h1>
          <div className={styles.chips}>
            {meta.technologies.map((tech) => (
              <span key={tech} className={styles.chip}>
                {tech}
              </span>
            ))}
          </div>
          <p className={styles.stackLine}>{meta.technologies.join(' · ')}</p>
          <a
            className={styles.extLink}
            href={meta.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.projects.githubCta}
          </a>
          <div className={styles.backRow}>{backToIndex(navigate)}</div>
        </div>
      )
    }

    if (pageId === 'demo') {
      return (
        <div className={styles.page}>
          <h1 className={styles.pageHeading}>{t.projects.demoLabel}</h1>
          <figure className={styles.figure}>
            <ProjectMock kind={meta.figure} />
            <figcaption>
              {t.projects.figureLabel} {number} — {category}
            </figcaption>
          </figure>
          <a
            className={styles.extLink}
            href={meta.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.projects.githubCta}
          </a>
          <div className={styles.backRow}>{backToIndex(navigate)}</div>
        </div>
      )
    }

    /* ── Overview (home page) ── */
    return (
      <div className={styles.page}>
        <p className={styles.docPath}>
          {t.projects.explorerPath}\{fileName} — {t.projects.fileLabel} {number}
        </p>
        <h1 className={styles.title}>{meta.name}</h1>
        <p className={styles.tagline}>{report.tagline}</p>

        <dl className={styles.metaTable}>
          <div>
            <dt>{t.projects.categoryLabel}</dt>
            <dd>{category}</dd>
          </div>
          <div>
            <dt>{t.projects.yearLabel}</dt>
            <dd>{year}</dd>
          </div>
          <div>
            <dt>{t.projects.metricLabel}</dt>
            <dd>{metric}</dd>
          </div>
          <div>
            <dt>{t.projects.stackLabel}</dt>
            <dd>{meta.technologies.join(' · ')}</dd>
          </div>
        </dl>

        <figure className={styles.figure}>
          <ProjectMock kind={meta.figure} />
          <figcaption>
            {t.projects.figureLabel} {number} — {category}
          </figcaption>
        </figure>

        <h2 className={styles.sectionHeading}>{t.projects.indexLabel}</h2>
        <ul className={styles.indexList}>
          {pages.slice(1).map((page) => (
            <li key={page.id}>
              <button
                type="button"
                className={styles.webLink}
                onClick={() => navigate(page.id)}
              >
                {page.label} →
              </button>
            </li>
          ))}
          <li>
            <a
              className={styles.webLink}
              href={meta.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.projects.githubCta}
            </a>
          </li>
        </ul>
      </div>
    )
  }

  return (
    <XpBrowserWindow
      pages={pages}
      baseAddress={`http://rohan.local/projects/${meta.id}`}
      onClose={onClose}
    >
      {renderPage}
    </XpBrowserWindow>
  )
}
