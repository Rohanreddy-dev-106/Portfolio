import { useMemo, useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { APPS, getAppTitle } from '../os/appRegistry'
import { PROJECTS_META, SKILL_CATEGORIES } from '../data/portfolioData'
import { SKILL_DETAILS } from '../data/skillDetails'

const SCOPES = ['all', 'apps', 'projects', 'skills', 'web']

export default function SearchApp() {
  const { t, language } = useLanguage()
  const { openApp } = useWindows()
  const labels = t.xp?.search ?? {}
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState('all')

  const index = useMemo(() => {
    const entries = []

    Object.keys(APPS).forEach((appId) => {
      entries.push({
        id: `app-${appId}`,
        type: 'apps',
        title: getAppTitle(t, appId),
        snippet: labels.appHint ?? 'Open this application',
        icon: APPS[appId].icon,
        action: () => openApp(appId),
      })
    })

    PROJECTS_META.forEach((project) => {
      entries.push({
        id: `project-${project.id}`,
        type: 'projects',
        title: project.name,
        snippet: `${t.projects.categories[project.id]} · ${t.projects.reports[project.id]?.tagline ?? ''}`,
        icon: 'projects',
        action: () =>
          openApp('ie', { initialPage: `project/${project.id}`, requestId: Date.now() }),
      })
    })

    SKILL_CATEGORIES.forEach((category) => {
      category.items.forEach((skill) => {
        const detail =
          SKILL_DETAILS[category.key]?.[skill]?.[language] ?? SKILL_DETAILS[category.key]?.[skill]?.en
        entries.push({
          id: `skill-${category.key}-${skill}`,
          type: 'skills',
          title: skill,
          snippet: `${t.skills.categories[category.key]} · ${detail?.subtitle ?? ''}`,
          icon: 'fileTxt',
          action: () =>
            openApp('ie', {
              initialPage: `note/${category.key}/${skill}`,
              requestId: Date.now(),
            }),
        })
      })
    })

    const pages = [
      { path: '/', label: t.xp?.ie?.homeTitle ?? 'Home Page' },
      { path: '/articles', label: t.xp?.ie?.articlesTitle ?? 'Articles' },
      { path: '/notes', label: t.xp?.ie?.notesTitle ?? 'Learning Notes' },
      { path: '/journey', label: t.xp?.ie?.journeyTitle ?? 'AI Learning Journey' },
      { path: '/profiles', label: t.xp?.ie?.profilesTitle ?? 'Profiles' },
    ]
    pages.forEach((page) => {
      entries.push({
        id: `web-${page.path}`,
        type: 'web',
        title: page.label,
        snippet: `Internet Explorer · ${page.path}`,
        icon: 'ie',
        action: () => openApp('ie', { initialPage: page.path, requestId: Date.now() }),
      })
    })

    return entries
  }, [t, language, labels, openApp])

  const trimmed = query.trim().toLowerCase()
  const results = useMemo(
    () =>
      trimmed
        ? index.filter(
            (entry) =>
              (scope === 'all' || entry.type === scope) &&
              `${entry.title} ${entry.snippet}`.toLowerCase().includes(trimmed)
          )
        : [],
    [index, scope, trimmed]
  )

  const scopeLabels = {
    all: labels.all ?? 'All',
    apps: labels.apps ?? 'Applications',
    projects: labels.projects ?? 'Projects',
    skills: labels.skills ?? 'Skills',
    web: labels.web ?? 'Web pages',
  }

  return (
    <div className="search-app">
      <aside className="search-side">
        <div className="search-companion">
          <XpIcon name="search" size={64} />
          <h2>{labels.title ?? 'Search Companion'}</h2>
          <p>
            {labels.intro ??
              'Search the whole portfolio: applications, project files, skills and web pages.'}
          </p>
        </div>
        <div className="search-scope">
          <h3>{labels.chooseScope ?? 'Choose a search option'}</h3>
          {SCOPES.map((id) => (
            <label key={id} className="search-scope-option">
              <input
                type="radio"
                name="scope"
                value={id}
                checked={scope === id}
                onChange={() => setScope(id)}
              />
              {scopeLabels[id]}
            </label>
          ))}
        </div>
      </aside>

      <main className="search-main">
        <form className="search-bar" onSubmit={(event) => event.preventDefault()}>
          <label className="xp-label" htmlFor="search-input">
            {labels.prompt ?? 'Search for files, folders, projects, skills or pages'}
          </label>
          <div className="search-bar-row">
            <XpIcon name="search" size={22} />
            <input
              id="search-input"
              className="xp-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.placeholder ?? 'Type a name or keyword…'}
              autoFocus
            />
            <button type="submit" className="xp-btn xp-btn-default">
              {labels.search ?? 'Search'}
            </button>
          </div>
        </form>

        <div className="search-results" role="listbox" aria-label={labels.results ?? 'Results'}>
          {!trimmed ? (
            <div className="search-empty">
              <XpIcon name="search" size={48} />
              <p>{labels.hint ?? 'Type a keyword to begin. Try “Python”, “DataLens” or “wallpaper”.'}</p>
            </div>
          ) : results.length === 0 ? (
            <div className="search-empty">
              <XpIcon name="info" size={44} />
              <p>{labels.noResults ?? 'No results found. Try a different keyword or scope.'}</p>
            </div>
          ) : (
            results.map((entry) => (
              <button
                key={entry.id}
                type="button"
                role="option"
                aria-selected="false"
                className="search-result"
                onClick={() => entry.action()}
              >
                <XpIcon name={entry.icon} size={28} />
                <span className="search-result-main">
                  <span className="search-result-title">{entry.title}</span>
                  <span className="search-result-snippet">{entry.snippet}</span>
                </span>
                <span className="xp-badge">{scopeLabels[entry.type]}</span>
              </button>
            ))
          )}
        </div>
      </main>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {results.length} {labels.resultsCount ?? 'results'}
        </span>
        <span className="xp-status-seg">{scopeLabels[scope]}</span>
      </div>
    </div>
  )
}
