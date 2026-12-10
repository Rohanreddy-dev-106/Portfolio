import { useMemo, useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import MenuBar from '../os/MenuBar'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { useDialogs } from '../os/Dialogs'
import { PROJECTS_META, PERSONAL } from '../data/portfolioData'
import { playSound } from '../os/audio'
import { copyText, EmptyState, ToolbarButton } from './shared'
import ProjectFigure from './ProjectFigure'

const FOLDER_IDS = ['all', 'ml', 'dl', 'nlp', 'llm', 'security', 'analysis', 'vision', 'web']

const FOLDER_PROJECTS = {
  all: PROJECTS_META.map((project) => project.id),
  ml: ['datalens'],
  dl: ['pulp-fibril-net'],
  nlp: [],
  llm: ['datalens'],
  security: [],
  analysis: ['datalens', 'astro-denoise'],
  vision: ['pulp-fibril-net', 'astro-denoise'],
  web: ['couple-co', 'datalens'],
}

export default function ProjectsApp({ windowId }) {
  const { t } = useLanguage()
  const { openApp, closeWindow } = useWindows()
  const { showDialog } = useDialogs()
  const labels = t.xp?.projects ?? {}
  const explorer = t.xp?.explorer ?? {}

  const [history, setHistory] = useState({ stack: ['root'], index: 0 })
  const [selected, setSelected] = useState(null)
  const [view, setView] = useState('grid')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [addressInput, setAddressInput] = useState('')
  const [statusOverride, setStatusOverride] = useState('')

  const folderId = history.stack[history.index]
  const folderLabel = (id) =>
    id === 'root' ? labels.rootFolder ?? 'My Projects' : labels.folders?.[id] ?? id
  const currentLabel = folderLabel(folderId)
  const projectIds = folderId === 'root' ? [] : FOLDER_PROJECTS[folderId] ?? []
  const projects = projectIds
    .map((id) => PROJECTS_META.find((project) => project.id === id))
    .filter(Boolean)
  const selectedProject = selected?.type === 'project'
    ? PROJECTS_META.find((project) => project.id === selected.id)
    : null

  const address = useMemo(() => {
    if (folderId === 'root') return labels.rootFolder ?? 'My Projects'
    return `${labels.rootFolder ?? 'My Projects'}\\${folderLabel(folderId)}`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folderId, labels, t])

  const navigate = (nextFolderId) => {
    playSound('click')
    setHistory((current) => ({
      stack: [...current.stack.slice(0, current.index + 1), nextFolderId],
      index: current.index + 1,
    }))
    setSelected(null)
    setAddressInput('')
  }

  const goBack = () => {
    if (history.index === 0) return
    setHistory((current) => ({ ...current, index: current.index - 1 }))
    setSelected(null)
  }

  const goForward = () => {
    if (history.index >= history.stack.length - 1) return
    setHistory((current) => ({ ...current, index: current.index + 1 }))
    setSelected(null)
  }

  const goUp = () => {
    if (folderId !== 'root') navigate('root')
  }

  const submitAddress = (event) => {
    event.preventDefault()
    const query = addressInput.trim().toLowerCase()
    if (!query) return
    const match = FOLDER_IDS.find(
      (id) => id === query || folderLabel(id).toLowerCase() === query
    )
    if (match) {
      navigate(match)
    } else if (query === (labels.rootFolder ?? 'my projects').toLowerCase()) {
      navigate('root')
    } else {
      setStatusOverride(explorer.notFound ?? 'Folder not found')
      window.setTimeout(() => setStatusOverride(''), 2500)
    }
  }

  const openProject = (projectId) => {
    playSound('open')
    openApp('ie', { initialPage: `project/${projectId}`, requestId: Date.now() })
  }

  const activate = (item) => {
    if (item.type === 'folder') navigate(item.id)
    else openProject(item.id)
  }

  const onItemClick = (event, item) => {
    setSelected(item)
    if (event.pointerType === 'touch' && selected?.id === item.id) activate(item)
  }

  const menus = [
    {
      label: t.xp?.menus?.file ?? 'File',
      items: [
        {
          label: explorer.open ?? 'Open',
          disabled: !selected,
          onClick: () => selected && activate(selected),
        },
        { separator: true },
        { label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) },
      ],
    },
    {
      label: t.xp?.menus?.view ?? 'View',
      items: [
        { label: labels.largeIcons ?? 'Large Icons', checked: view === 'grid', onClick: () => setView('grid') },
        { label: labels.listView ?? 'List', checked: view === 'list', onClick: () => setView('list') },
        { separator: true },
        { label: explorer.back ?? 'Back', disabled: history.index === 0, onClick: goBack },
        { label: explorer.forward ?? 'Forward', disabled: history.index >= history.stack.length - 1, onClick: goForward },
        { label: explorer.up ?? 'Up', disabled: folderId === 'root', onClick: goUp },
        { separator: true },
        { label: explorer.refresh ?? 'Refresh', onClick: () => setSelected((current) => current) },
      ],
    },
    {
      label: labels.favorites ?? 'Favorites',
      items: [
        { label: labels.rootFolder ?? 'My Projects', onClick: () => navigate('root') },
        ...FOLDER_IDS.map((id) => ({
          label: folderLabel(id),
          onClick: () => navigate(id),
        })),
      ],
    },
    {
      label: t.xp?.menus?.tools ?? 'Tools',
      items: [
        {
          label: labels.githubProfile ?? 'Open GitHub profile',
          onClick: () => window.open(PERSONAL.github, '_blank', 'noopener,noreferrer'),
        },
        { label: labels.openResume ?? 'Open resume', onClick: () => openApp('resume') },
      ],
    },
    {
      label: t.xp?.menus?.help ?? 'Help',
      items: [
        {
          label: labels.about ?? 'About My Projects',
          onClick: () =>
            showDialog({
              title: labels.about ?? 'About My Projects',
              icon: 'info',
              message: labels.aboutText ?? 'Real projects only, grouped by the domains they belong to.',
              buttons: [{ label: t.xp?.common?.ok ?? 'OK', value: true, default: true }],
            }),
        },
      ],
    },
  ]

  const itemCount = folderId === 'root' ? FOLDER_IDS.length : projects.length

  return (
    <div className="app-explorer">
      <MenuBar menus={menus} ariaLabel={labels.menuLabel ?? 'Projects menu'} />

      <div className="xp-toolbar">
        <ToolbarButton icon="back" label={explorer.back ?? 'Back'} onClick={goBack} disabled={history.index === 0} />
        <ToolbarButton icon="forward" label={explorer.forward ?? 'Forward'} onClick={goForward} disabled={history.index >= history.stack.length - 1} />
        <ToolbarButton icon="up" label={explorer.up ?? 'Up'} onClick={goUp} disabled={folderId === 'root'} />
        <span className="xp-tool-sep" />
        <ToolbarButton icon="search" label={explorer.search ?? 'Search'} onClick={() => openApp('search')} />
        <ToolbarButton icon="folders" label={explorer.folders ?? 'Folders'} pressed={sidebarOpen} onClick={() => setSidebarOpen((current) => !current)} />
        <ToolbarButton icon={view === 'grid' ? 'list' : 'views'} label={view === 'grid' ? labels.listView ?? 'List' : labels.largeIcons ?? 'Large Icons'} onClick={() => setView((current) => (current === 'grid' ? 'list' : 'grid'))} />
      </div>

      <div className="xp-addressbar">
        <span className="xp-address-label">{explorer.address ?? 'Address'}</span>
        <form className="xp-address-field" onSubmit={submitAddress}>
          <XpIcon name="folderOpen" size={16} />
          <input
            value={addressInput || address}
            onChange={(event) => setAddressInput(event.target.value)}
            onFocus={() => setAddressInput(address)}
            onBlur={() => setAddressInput('')}
            aria-label={explorer.address ?? 'Address'}
            spellCheck="false"
          />
          <button type="submit" className="xp-address-go" aria-label={explorer.go ?? 'Go'} title={explorer.go ?? 'Go'}>
            <XpIcon name="forward" size={16} />
          </button>
        </form>
      </div>

      <div className="explorer-body">
        {sidebarOpen && (
          <aside className="xp-taskpane">
            <div className="xp-taskpane-group">
              <div className="xp-taskpane-title">
                <XpIcon name="projects" size={16} /> {labels.tasks ?? 'Project Tasks'}
              </div>
              <div className="xp-taskpane-body">
                <button
                  type="button"
                  className="xp-task-link"
                  disabled={!selectedProject}
                  onClick={() => selectedProject && openProject(selectedProject.id)}
                >
                  {labels.openCaseStudy ?? 'Open case study'}
                </button>
                <button
                  type="button"
                  className="xp-task-link"
                  disabled={!selectedProject}
                  onClick={() => selectedProject && window.open(selectedProject.github, '_blank', 'noopener,noreferrer')}
                >
                  {labels.viewGithub ?? 'View on GitHub'}
                </button>
                <button type="button" className="xp-task-link" onClick={() => navigate('all')}>
                  {labels.openAll ?? 'Open all projects'}
                </button>
                <button
                  type="button"
                  className="xp-task-link"
                  onClick={() => window.open(PERSONAL.github, '_blank', 'noopener,noreferrer')}
                >
                  {labels.githubProfile ?? 'Open GitHub profile'}
                </button>
              </div>
            </div>

            <div className="xp-taskpane-group">
              <div className="xp-taskpane-title">
                <XpIcon name="info" size={16} /> {labels.details ?? 'Details'}
              </div>
              <div className="xp-taskpane-body">
                {selectedProject ? (
                  <div className="explorer-details">
                    <ProjectFigure kind={selectedProject.figure} />
                    <strong>{selectedProject.name}</strong>
                    <span>{t.projects.categories[selectedProject.id]}</span>
                    <span className="xp-muted">
                      {t.projects.yearLabel}: {selectedProject.year}
                    </span>
                    <span className="xp-muted">
                      {t.projects.metricLabel}: {t.projects.metrics[selectedProject.id]}
                    </span>
                    <div className="explorer-details-stack">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="xp-badge">{tech}</span>
                      ))}
                    </div>
                    <div className="explorer-details-actions">
                      <button type="button" className="xp-btn" onClick={() => openProject(selectedProject.id)}>
                        {labels.openCaseStudy ?? 'Open case study'}
                      </button>
                      <button
                        type="button"
                        className="xp-btn"
                        onClick={async () => {
                          const copied = await copyText(selectedProject.github)
                          setStatusOverride(copied ? (explorer.linkCopied ?? 'Link copied') : (explorer.copyFailed ?? 'Copy failed'))
                          window.setTimeout(() => setStatusOverride(''), 2500)
                        }}
                      >
                        {labels.copyLink ?? 'Copy link'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="explorer-details-empty">
                    {labels.selectHint ?? 'Select a project to see its details.'}
                  </p>
                )}
              </div>
            </div>

            <div className="xp-taskpane-group">
              <div className="xp-taskpane-title">
                <XpIcon name="documents" size={16} /> {explorer.otherPlaces ?? 'Other Places'}
              </div>
              <div className="xp-taskpane-body">
                <button type="button" className="xp-task-link" onClick={() => openApp('documents')}>
                  {t.xp?.apps?.documents?.title ?? 'My Documents'}
                </button>
                <button type="button" className="xp-task-link" onClick={() => openApp('resume')}>
                  {t.xp?.apps?.resume?.title ?? 'My Resume'}
                </button>
                <button type="button" className="xp-task-link" onClick={() => openApp('contact')}>
                  {t.xp?.apps?.contact?.title ?? 'Contact'}
                </button>
              </div>
            </div>
          </aside>
        )}

        <div
          className={`explorer-content ${view === 'list' ? 'is-list' : 'is-grid'}`}
          role="listbox"
          aria-label={currentLabel}
          tabIndex={-1}
        >
          {folderId === 'root' ? (
            FOLDER_IDS.map((id) => (
              <button
                key={id}
                type="button"
                role="option"
                aria-selected={selected?.type === 'folder' && selected.id === id}
                className={`explorer-item ${selected?.type === 'folder' && selected.id === id ? 'is-selected' : ''}`}
                onClick={(event) => onItemClick(event, { type: 'folder', id })}
                onDoubleClick={() => navigate(id)}
              >
                <XpIcon name="folder" size={view === 'grid' ? 42 : 20} />
                <span className="explorer-item-main">
                  <span className="explorer-item-name">{folderLabel(id)}</span>
                  <span className="explorer-item-sub">
                    {(FOLDER_PROJECTS[id]?.length ?? 0)} {t.projects.filesLabel ?? 'files'}
                  </span>
                </span>
              </button>
            ))
          ) : projects.length === 0 ? (
            <EmptyState icon="folderOpen" title={labels.empty ?? 'This folder is empty'}>
              {labels.emptyNote ?? 'No published project in this category yet. Other categories may contain related work.'}
            </EmptyState>
          ) : (
            projects.map((project) => (
              <button
                key={project.id}
                type="button"
                role="option"
                aria-selected={selected?.type === 'project' && selected.id === project.id}
                className={`explorer-item ${selected?.type === 'project' && selected.id === project.id ? 'is-selected' : ''}`}
                onClick={(event) => onItemClick(event, { type: 'project', id: project.id })}
                onDoubleClick={() => openProject(project.id)}
              >
                <XpIcon name="projects" size={view === 'grid' ? 42 : 20} />
                <span className="explorer-item-main">
                  <span className="explorer-item-name">{project.name}</span>
                  <span className="explorer-item-sub">
                    {t.projects.categories[project.id]} · {project.year}
                  </span>
                </span>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {statusOverride ||
            (explorer.objects ?? '{count} objects').replace('{count}', itemCount)}
        </span>
        <span className="xp-status-seg">
          <XpIcon name="computer" size={14} /> {t.xp?.taskbar?.myComputer ?? 'My Computer'}
        </span>
      </div>
    </div>
  )
}
