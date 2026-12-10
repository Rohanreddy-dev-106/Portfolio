import XpIcon from '../os/icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { ACADEMIC_RECORDS, PERSONAL, PROJECTS_META } from '../data/portfolioData'
import { formatScore } from '../i18n/formatDate'

export default function ExperienceApp() {
  const { t, language } = useLanguage()
  const { openApp } = useWindows()
  const labels = t.xp?.experience ?? {}

  const entries = [
    ...ACADEMIC_RECORDS.map((record) => ({
      id: `edu-${record.id}`,
      kind: 'education',
      year: Number(record.year),
      title: t.education.records[record.id]?.title ?? record.id,
      org: `${record.institution} · ${record.location}`,
      detail: t.education.records[record.id]?.programme ?? '',
      badge: `${t.education.scoreLabel}: ${formatScore(record.score, language)}`,
    })),
    ...PROJECTS_META.map((project) => ({
      id: `project-${project.id}`,
      kind: 'project',
      year: Number(project.year),
      title: project.name,
      org: t.projects.categories[project.id] ?? '',
      detail: t.projects.reports[project.id]?.tagline ?? '',
      badge: t.projects.metrics[project.id] ?? '',
      projectId: project.id,
    })),
  ].sort((a, b) => a.year - b.year || (a.kind === 'education' ? -1 : 1))

  const years = [...new Set(entries.map((entry) => entry.year))]

  return (
    <div className="experience-app">
      <header className="experience-header">
        <XpIcon name="experience" size={44} />
        <div className="experience-header-main">
          <h1>{labels.title ?? 'Experience & Milestones'}</h1>
          <p>{labels.subtitle ?? 'Academic and project record, 2020 – 2026.'}</p>
        </div>
        <div className="experience-header-badges">
          <span className="xp-badge">B.Tech CSE · 2026</span>
          <span className="xp-badge">CGPA {formatScore(PERSONAL.cgpa, language)}</span>
        </div>
      </header>

      <div className="experience-body">
        <div className="experience-timeline" role="list">
          {years.map((year) => (
            <section className="experience-year-group" key={year}>
              <h2 className="experience-year">{year}</h2>
              {entries
                .filter((entry) => entry.year === year)
                .map((entry) => (
                  <article className="experience-entry" key={entry.id} role="listitem">
                    <span className={`experience-marker is-${entry.kind}`} aria-hidden="true">
                      <XpIcon name={entry.kind === 'education' ? 'documents' : 'projects'} size={26} />
                    </span>
                    <div className="experience-card">
                      <div className="experience-card-head">
                        <strong>{entry.title}</strong>
                        <span className={`xp-badge ${entry.kind === 'project' ? 'is-project' : ''}`}>
                          {entry.badge}
                        </span>
                      </div>
                      <div className="experience-org">{entry.org}</div>
                      <p>{entry.detail}</p>
                      {entry.kind === 'project' && (
                        <button
                          type="button"
                          className="xp-link"
                          onClick={() =>
                            openApp('ie', {
                              initialPage: `project/${entry.projectId}`,
                              requestId: Date.now(),
                            })
                          }
                        >
                          {labels.openCaseStudy ?? 'Open case study'} »
                        </button>
                      )}
                    </div>
                  </article>
                ))}
            </section>
          ))}
        </div>

        <aside className="xp-taskpane experience-tasks">
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="experience" size={16} /> {labels.tasks ?? 'Experience Tasks'}
            </div>
            <div className="xp-taskpane-body">
              <button type="button" className="xp-task-link" onClick={() => openApp('resume')}>
                {labels.openResume ?? 'Open resume'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('projects')}>
                {labels.openProjects ?? 'Open project files'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('contact')}>
                {labels.contact ?? 'Contact Rohan'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('about')}>
                {labels.about ?? 'About me'}
              </button>
            </div>
          </div>
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="ie" size={16} /> {labels.profiles ?? 'Profiles'}
            </div>
            <div className="xp-taskpane-body">
              <a className="xp-task-link" href={PERSONAL.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="xp-task-link" href={PERSONAL.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="xp-task-link" href={`mailto:${PERSONAL.email}`}>Email</a>
            </div>
          </div>
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="info" size={16} /> {labels.noteTitle ?? 'Note'}
            </div>
            <div className="xp-taskpane-body">
              <p className="experience-note">
                {labels.note ??
                  'This timeline lists academic milestones and personal projects only. No professional employment is claimed.'}
              </p>
            </div>
          </div>
        </aside>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {entries.length} {labels.entries ?? 'milestones'}
        </span>
        <span className="xp-status-seg">{PERSONAL.college}</span>
      </div>
    </div>
  )
}
