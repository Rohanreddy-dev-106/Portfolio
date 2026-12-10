import { useMemo, useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { PERSONAL, PROJECTS_META, SKILL_CATEGORIES } from '../data/portfolioData'
import { SKILL_DETAILS } from '../data/skillDetails'

export default function ControlPanelApp() {
  const { t, language } = useLanguage()
  const { openApp } = useWindows()
  const [view, setView] = useState({ type: 'home' })
  const labels = t.xp?.skillsApp ?? {}

  const stackSkills = useMemo(
    () => new Set(PROJECTS_META.flatMap((project) => project.technologies.map((tech) => tech.toLowerCase()))),
    []
  )

  const categoryFor = (key) => SKILL_CATEGORIES.find((category) => category.key === key)
  const categoryLabel = (key) => t.skills.categories[key] ?? key

  const address =
    view.type === 'home'
      ? labels.controlPanel ?? 'Control Panel'
      : view.type === 'category'
        ? `Control Panel\\${labels.skills ?? 'Skills'}\\${categoryLabel(view.key)}`
        : `Control Panel\\${labels.skills ?? 'Skills'}\\${categoryLabel(view.key)}\\${view.skill}.txt`

  const goUp = () => {
    if (view.type === 'skill') setView({ type: 'category', key: view.key })
    else if (view.type === 'category') setView({ type: 'home' })
  }

  return (
    <div className="cp-app">
      <div className="xp-toolbar">
        <button type="button" className="xp-tool-btn" onClick={goUp} disabled={view.type === 'home'}>
          <XpIcon name="up" size={20} />
          <span>{t.xp?.explorer?.up ?? 'Up'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => setView({ type: 'home' })} disabled={view.type === 'home'}>
          <XpIcon name="home" size={20} />
          <span>{t.xp?.explorer?.home ?? 'Home'}</span>
        </button>
        <span className="xp-tool-sep" />
        <button type="button" className="xp-tool-btn" onClick={() => openApp('settings')}>
          <XpIcon name="settings" size={20} />
          <span>{labels.display ?? 'Display'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => openApp('about')}>
          <XpIcon name="user" size={20} />
          <span>{labels.userAccounts ?? 'User Accounts'}</span>
        </button>
      </div>

      <div className="cp-address">
        <XpIcon name="skills" size={18} />
        <span>{address}</span>
        <button
          type="button"
          className="xp-address-go"
          onClick={goUp}
          disabled={view.type === 'home'}
          aria-label={t.xp?.explorer?.up ?? 'Up'}
          title={t.xp?.explorer?.up ?? 'Up'}
        >
          <XpIcon name="forward" size={16} />
        </button>
      </div>

      <div className="cp-body">
        <aside className="xp-taskpane cp-taskpane">
          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="skills" size={16} /> {labels.controlPanel ?? 'Control Panel'}
            </div>
            <div className="xp-taskpane-body">
              <p className="cp-task-note">
                {labels.intro ?? 'Windows XP-style settings for the Rohan XP portfolio.'}
              </p>
            </div>
          </div>

          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="folder" size={16} /> {labels.skills ?? 'Skills'}
            </div>
            <div className="xp-taskpane-body">
              {SKILL_CATEGORIES.map((category) => (
                <button
                  key={category.key}
                  type="button"
                  className="xp-task-link"
                  onClick={() => setView({ type: 'category', key: category.key })}
                >
                  {categoryLabel(category.key)}
                </button>
              ))}
            </div>
          </div>

          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="settings" size={16} /> {labels.seeAlso ?? 'See Also'}
            </div>
            <div className="xp-taskpane-body">
              <button type="button" className="xp-task-link" onClick={() => openApp('settings', { initialTab: 'desktop' })}>
                {labels.display ?? 'Display'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('settings', { initialTab: 'sounds' })}>
                {labels.sounds ?? 'Sounds'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('settings', { initialTab: 'language' })}>
                {labels.language ?? 'Language'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('about')}>
                {labels.system ?? 'System Information'}
              </button>
              <button type="button" className="xp-task-link" onClick={() => openApp('pictures')}>
                {labels.pictures ?? 'Wallpapers'}
              </button>
            </div>
          </div>

          <div className="xp-taskpane-group">
            <div className="xp-taskpane-title">
              <XpIcon name="help" size={16} /> {labels.help ?? 'Help'}
            </div>
            <div className="xp-taskpane-body">
              <button type="button" className="xp-task-link" onClick={() => openApp('help')}>
                {labels.helpTopics ?? 'Help and Support'}
              </button>
              <a className="xp-task-link" href={`mailto:${PERSONAL.email}`}>
                {labels.contact ?? 'Contact Rohan'}
              </a>
            </div>
          </div>
        </aside>

        <main className="cp-content">
          {view.type === 'home' && (
            <>
              <h2 className="cp-heading">{labels.pickCategory ?? 'Pick a category'}</h2>
              <p className="cp-honesty">
                <XpIcon name="info" size={16} />
                <span>
                  {labels.levelsNote ??
                    'No proficiency percentages are shown. Each skill note explains how the skill is actually used and what is being learned next.'}
                </span>
              </p>

              <div className="cp-category-list">
                {SKILL_CATEGORIES.map((category) => (
                  <div className="cp-category" key={category.key}>
                    <XpIcon name="skills" size={36} />
                    <div className="cp-category-main">
                      <button
                        type="button"
                        className="cp-category-title"
                        onClick={() => setView({ type: 'category', key: category.key })}
                      >
                        {categoryLabel(category.key)}
                      </button>
                      <p>{category.items.join(' · ')}</p>
                    </div>
                    <span className="cp-category-count">
                      {category.items.length} {t.skills.filesLabel}
                    </span>
                  </div>
                ))}
              </div>

              <h2 className="cp-heading cp-see-also-heading">{labels.seeAlso ?? 'See Also'}</h2>
              <div className="cp-applet-grid">
                {[
                  { icon: 'settings', title: labels.display ?? 'Display', tab: 'desktop' },
                  { icon: 'volume', title: labels.sounds ?? 'Sounds', tab: 'sounds' },
                  { icon: 'ie', title: labels.language ?? 'Language', tab: 'language' },
                  { icon: 'about', title: labels.userAccounts ?? 'User Accounts', app: 'about' },
                  { icon: 'help', title: labels.helpTopics ?? 'Help and Support', app: 'help' },
                ].map((applet) => (
                  <button
                    key={applet.title}
                    type="button"
                    className="cp-applet"
                    onClick={() =>
                      applet.app
                        ? openApp(applet.app)
                        : openApp('settings', { initialTab: applet.tab })
                    }
                  >
                    <XpIcon name={applet.icon} size={34} />
                    <span>{applet.title}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {view.type === 'category' && categoryFor(view.key) && (
            <>
              <h2 className="cp-heading">{categoryLabel(view.key)}</h2>
              <p className="cp-crumb">
                <button type="button" className="xp-link" onClick={() => setView({ type: 'home' })}>
                  {labels.controlPanel ?? 'Control Panel'}
                </button>{' '}
                » {categoryLabel(view.key)}
              </p>
              <div className="cp-skill-grid">
                {categoryFor(view.key).items.map((skill) => {
                  const detail =
                    SKILL_DETAILS[view.key]?.[skill]?.[language] ?? SKILL_DETAILS[view.key]?.[skill]?.en
                  return (
                    <button
                      key={skill}
                      type="button"
                      className="cp-skill-item"
                      onClick={() => setView({ type: 'skill', key: view.key, skill })}
                    >
                      <XpIcon name="fileTxt" size={32} />
                      <span className="cp-skill-name">{skill}</span>
                      <span className="cp-skill-sub">{detail?.subtitle}</span>
                      {stackSkills.has(skill.toLowerCase()) && (
                        <span className="xp-badge">{labels.inProjects ?? 'Used in projects'}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {view.type === 'skill' && (
            <SkillDetail
              categoryKey={view.key}
              skill={view.skill}
              language={language}
              stackSkills={stackSkills}
              onBack={() => setView({ type: 'category', key: view.key })}
              onOpenProject={(projectId) =>
                openApp('ie', { initialPage: `project/${projectId}`, requestId: Date.now() })
              }
            />
          )}
        </main>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {view.type === 'home'
            ? SKILL_CATEGORIES.length
            : view.type === 'category'
              ? categoryFor(view.key)?.items.length ?? 0
              : 1}{' '}
          {(t.xp?.explorer?.objects ?? '{count} objects').replace('{count}', '').trim()}
        </span>
        <span className="xp-status-seg">
          <XpIcon name="user" size={14} /> {PERSONAL.name}
        </span>
      </div>
    </div>
  )
}

function SkillDetail({ categoryKey, skill, language, stackSkills, onBack, onOpenProject }) {
  const { t } = useLanguage()
  const labels = t.xp?.skillsApp ?? {}
  const detail = SKILL_DETAILS[categoryKey]?.[skill]?.[language] ?? SKILL_DETAILS[categoryKey]?.[skill]?.en
  if (!detail) return null
  const headings = t.skills.notepad.headings
  const related = PROJECTS_META.filter((project) =>
    project.technologies.some((tech) => tech.toLowerCase() === skill.toLowerCase())
  )

  return (
    <div className="cp-skill-detail">
      <div className="cp-notepad">
        <div className="cp-notepad-titlebar">
          <XpIcon name="notepad" size={18} />
          <span>{skill}.txt</span>
          <button type="button" className="xp-tray-popup-close" onClick={onBack} aria-label={t.window?.close ?? 'Close'}>
            ×
          </button>
        </div>
        <div className="cp-notepad-menu" aria-hidden="true">
          <span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span>
        </div>
        <div className="cp-notepad-body">
          <h1>{skill}</h1>
          <p className="cp-notepad-sub">{detail.subtitle}</p>
          <div className="cp-notepad-meta">
            {stackSkills.has(skill.toLowerCase()) && (
              <span className="xp-badge">{labels.inProjects ?? 'Used in projects'}</span>
            )}
            <span className="xp-badge">{t.skills.categories[categoryKey]}</span>
          </div>
          {detail.paragraphs.map((paragraph, index) => (
            <section key={index}>
              <h2>{headings[index] ?? ''}</h2>
              <p>{paragraph}</p>
            </section>
          ))}
          {related.length > 0 && (
            <section>
              <h2>{t.xp?.ie?.relatedProjects ?? 'Related projects'}</h2>
              <ul className="cp-related-list">
                {related.map((project) => (
                  <li key={project.id}>
                    <button type="button" className="xp-link" onClick={() => onOpenProject(project.id)}>
                      {project.name}
                    </button>{' '}
                    — {t.projects.categories[project.id]}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <div className="cp-notepad-status">
          <span>{detail.paragraphs.join(' ').split(/\s+/).length} {t.skills.notepad.words}</span>
          <span>{t.skills.notepad.minRead}</span>
        </div>
      </div>
      <button type="button" className="xp-btn cp-back-btn" onClick={onBack}>
        ← {labels.backToSkills ?? 'Back to skills'}
      </button>
    </div>
  )
}
