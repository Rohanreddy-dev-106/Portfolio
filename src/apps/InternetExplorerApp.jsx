import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import MenuBar from '../os/MenuBar'
import ContextMenu from '../os/ContextMenu'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { useDialogs } from '../os/Dialogs'
import { PERSONAL, PROJECTS_META, SKILL_CATEGORIES } from '../data/portfolioData'
import { SKILL_DETAILS } from '../data/skillDetails'
import { playSound } from '../os/audio'
import { copyText, ExternalLink, useWindowTitle } from './shared'
import ProjectFigure from './ProjectFigure'

const BASE = 'http://www.rohanxp.local'
const FAVORITES_KEY = 'rohanxp_ie_favorites_v1'
const ERROR_PATH = '__error'

const slugify = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const NOTE_INDEX = SKILL_CATEGORIES.flatMap((category) =>
  category.items.map((skill) => ({
    category: category.key,
    skill,
    slug: slugify(skill),
  }))
)

function findNote(category, slug) {
  return NOTE_INDEX.find((note) => note.category === category && note.slug === slug)
}

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY)
    const parsed = raw ? JSON.parse(raw) : null
    return Array.isArray(parsed) && parsed.length ? parsed : ['/', '/articles', '/notes', '/journey', '/profiles']
  } catch {
    return ['/', '/articles', '/notes', '/journey', '/profiles']
  }
}

export default function InternetExplorerApp({ windowId, initialPage, requestId }) {
  const { t, language } = useLanguage()
  const { openApp, closeWindow } = useWindows()
  const { showDialog } = useDialogs()
  const ieLabels = t.xp?.ie ?? {}
  const browserLabels = t.browser

  const contentRef = useRef(null)
  const [history, setHistory] = useState({ stack: ['/'], index: 0 })
  const [errorAddress, setErrorAddress] = useState('')
  const [loading, setLoading] = useState(true)
  const [statusOverride, setStatusOverride] = useState('')
  const [addressInput, setAddressInput] = useState('')
  const [addressFocused, setAddressFocused] = useState(false)
  const [findOpen, setFindOpen] = useState(false)
  const [findQuery, setFindQuery] = useState('')
  const [favorites, setFavorites] = useState(loadFavorites)
  const [menu, setMenu] = useState(null)

  const path = history.stack[history.index]

  const projectFor = useCallback(
    (id) => PROJECTS_META.find((project) => project.id === id),
    []
  )

  const resolvePage = useCallback(
    (candidate) => {
      if (candidate === ERROR_PATH) return { type: 'error' }
      if (candidate === '/' || candidate === '/home') {
        return { type: 'home', title: ieLabels.homeTitle ?? 'Home Page' }
      }
      if (candidate === '/articles') {
        return { type: 'articles', title: ieLabels.articlesTitle ?? 'Articles' }
      }
      if (candidate === '/notes') {
        return { type: 'notes', title: ieLabels.notesTitle ?? 'Learning Notes' }
      }
      if (candidate === '/journey') {
        return { type: 'journey', title: ieLabels.journeyTitle ?? 'AI Learning Journey' }
      }
      if (candidate === '/profiles') {
        return { type: 'profiles', title: ieLabels.profilesTitle ?? 'Profiles' }
      }
      const article = candidate.match(/^\/articles\/([^/]+)$/)
      if (article) {
        const project = projectFor(article[1])
        if (project) return { type: 'article', projectId: project.id, title: project.name }
      }
      const note = candidate.match(/^\/notes\/([^/]+)\/([^/]+)$/)
      if (note) {
        const found = findNote(note[1], note[2])
        if (found) return { type: 'note', note: found, title: found.skill }
      }
      return null
    },
    [ieLabels, projectFor]
  )

  const currentPage = resolvePage(path)
  const pageTitle =
    path === ERROR_PATH
      ? browserLabels.cannotDisplayTitle
      : currentPage?.title ?? ieLabels.homeTitle ?? 'Home Page'

  useWindowTitle(windowId, `${pageTitle} - Internet Explorer`)

  const address = path === ERROR_PATH ? errorAddress : `${BASE}${path}`

  useEffect(() => {
    if (addressFocused) return
    setAddressInput(address)
  }, [address, addressFocused])

  useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => setLoading(false), 520)
    return () => window.clearTimeout(timer)
  }, [path])

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      // Ignore storage restrictions.
    }
  }, [favorites])

  const pushHistory = useCallback((nextPath) => {
    setHistory((current) => ({
      stack: [...current.stack.slice(0, current.index + 1), nextPath],
      index: current.index + 1,
    }))
    setFindOpen(false)
  }, [])

  const navigate = useCallback(
    (raw) => {
      let value = (raw ?? '').trim()
      if (!value) return
      if (/^https?:\/\//i.test(value)) {
        try {
          const url = new URL(value)
          if (url.hostname === 'www.rohanxp.local' || url.hostname === 'rohanxp.local') {
            value = url.pathname
          } else {
            setErrorAddress(value)
            pushHistory(ERROR_PATH)
            return
          }
        } catch {
          setErrorAddress(value)
          pushHistory(ERROR_PATH)
          return
        }
      }
      if (!value.startsWith('/')) value = `/${value}`
      value = value.replace(/\/+$/, '') || '/'
      if (!resolvePage(value)) {
        setErrorAddress(value)
        pushHistory(ERROR_PATH)
        return
      }
      pushHistory(value)
    },
    [pushHistory, resolvePage]
  )

  const pathFromInitial = useCallback((initial) => {
    if (!initial) return null
    if (initial.startsWith('/')) return initial
    if (initial.startsWith('project/')) return `/articles/${initial.slice('project/'.length)}`
    if (initial.startsWith('note/')) {
      const remainder = initial.slice('note/'.length)
      const [category, skill] = remainder.split('/')
      return `/notes/${category}/${slugify(skill ?? '')}`
    }
    return `/${initial}`
  }, [])

  const initialPath = pathFromInitial(initialPage)
  const lastInitial = useRef(null)
  const lastRequest = useRef('__mount')
  useEffect(() => {
    if (!initialPath) return
    if (lastRequest.current === requestId && lastInitial.current === initialPath) return
    lastRequest.current = requestId
    lastInitial.current = initialPath
    navigate(initialPath)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPath, requestId])

  const goBack = () => {
    if (history.index === 0) return
    playSound('click')
    setHistory((current) => ({ ...current, index: current.index - 1 }))
  }

  const goForward = () => {
    if (history.index >= history.stack.length - 1) return
    playSound('click')
    setHistory((current) => ({ ...current, index: current.index + 1 }))
  }

  const goHome = () => navigate('/')

  const submitAddress = (event) => {
    event.preventDefault()
    setAddressFocused(false)
    navigate(addressInput)
  }

  const findNext = (event) => {
    event.preventDefault()
    const query = findQuery.trim()
    if (!query) return
    const found = typeof window.find === 'function' ? window.find(query) : false
    setStatusOverride(
      `“${query}” — ${found ? browserLabels.found : browserLabels.notFound}`
    )
    window.setTimeout(() => setStatusOverride(''), 2600)
  }

  const toggleFavorite = () => {
    if (path === ERROR_PATH) return
    setFavorites((current) =>
      current.includes(path) ? current.filter((item) => item !== path) : [...current, path]
    )
    setStatusOverride(
      favorites.includes(path) ? browserLabels.removedFavorite : browserLabels.addedFavorite
    )
    window.setTimeout(() => setStatusOverride(''), 2400)
  }

  const printPage = () => {
    const node = contentRef.current
    if (!node) return
    const win = window.open('', '_blank', 'width=760,height=900')
    if (!win) return
    win.document.write(
      `<!doctype html><html><head><title>${pageTitle} - Internet Explorer</title>` +
        `<style>body{font-family:"Times New Roman",serif;max-width:72ch;margin:40px auto;padding:0 20px;line-height:1.55;color:#111}` +
        `h1{font-family:Arial,sans-serif;font-size:26px}h2{font-family:Arial,sans-serif;font-size:18px;margin-top:28px}` +
        `a{color:#0000cc}table{border-collapse:collapse}td,th{border:1px solid #999;padding:5px 9px;font-size:13px}` +
        `figure{margin:14px 0}img,svg{max-width:100%}</style></head>` +
        `<body>${node.innerHTML}</body></html>`
    )
    win.document.close()
    win.focus()
    win.print()
  }

  const openMenu = (event, kind) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (kind === 'favorites') {
      setMenu({
        x: rect.left,
        y: rect.bottom,
        label: browserLabels.favorites,
        items: [
          ...favorites.map((favorite) => ({
            label: resolvePage(favorite)?.title ?? favorite,
            checked: favorite === path,
            onClick: () => navigate(favorite),
          })),
          { separator: true },
          {
            label: favorites.includes(path)
              ? ieLabels.removeFavorite ?? 'Remove from Favorites'
              : ieLabels.addFavorite ?? 'Add to Favorites',
            disabled: path === ERROR_PATH,
            onClick: toggleFavorite,
          },
        ],
      })
    } else {
      setMenu({
        x: rect.left,
        y: rect.bottom,
        label: browserLabels.history,
        items: history.stack.map((entry, index) => ({
          label: entry === ERROR_PATH ? browserLabels.cannotDisplayTitle : resolvePage(entry)?.title ?? entry,
          checked: index === history.index,
          onClick: () => setHistory((current) => ({ ...current, index })),
        })),
      })
    }
  }

  const copyAddress = async () => {
    const ok = await copyText(address)
    setStatusOverride(ok ? browserLabels.linkCopied : browserLabels.notFound)
    window.setTimeout(() => setStatusOverride(''), 2400)
  }

  const menus = useMemo(
    () => [
      {
        label: t.xp?.menus?.file ?? 'File',
        items: [
          { label: browserLabels.home, onClick: goHome },
          { label: browserLabels.print, onClick: printPage },
          { separator: true },
          { label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) },
        ],
      },
      {
        label: t.xp?.menus?.edit ?? 'Edit',
        items: [
          { label: browserLabels.search, onClick: () => setFindOpen(true) },
          { label: ieLabels.copyAddress ?? 'Copy Address', onClick: copyAddress },
        ],
      },
      {
        label: t.xp?.menus?.view ?? 'View',
        items: [
          { label: browserLabels.back, disabled: history.index === 0, onClick: goBack },
          { label: browserLabels.forward, disabled: history.index >= history.stack.length - 1, onClick: goForward },
          { label: browserLabels.stop, disabled: !loading, onClick: () => setLoading(false) },
          { label: browserLabels.refresh, onClick: () => setHistory((current) => ({ ...current })) },
          { separator: true },
          { label: browserLabels.home, onClick: goHome },
          { label: ieLabels.articlesTitle ?? 'Articles', onClick: () => navigate('/articles') },
          { label: ieLabels.notesTitle ?? 'Learning Notes', onClick: () => navigate('/notes') },
          { label: ieLabels.journeyTitle ?? 'AI Learning Journey', onClick: () => navigate('/journey') },
          { label: ieLabels.profilesTitle ?? 'Profiles', onClick: () => navigate('/profiles') },
        ],
      },
      {
        label: browserLabels.favorites,
        items: [
          ...favorites.map((favorite) => ({
            label: resolvePage(favorite)?.title ?? favorite,
            onClick: () => navigate(favorite),
          })),
          { separator: true },
          {
            label: favorites.includes(path)
              ? ieLabels.removeFavorite ?? 'Remove from Favorites'
              : ieLabels.addFavorite ?? 'Add to Favorites',
            disabled: path === ERROR_PATH,
            onClick: toggleFavorite,
          },
        ],
      },
      {
        label: t.xp?.menus?.tools ?? 'Tools',
        items: [
          { label: browserLabels.mail, onClick: () => openApp('contact') },
          { label: ieLabels.github ?? 'GitHub', onClick: () => window.open(PERSONAL.github, '_blank', 'noopener,noreferrer') },
          { label: ieLabels.linkedin ?? 'LinkedIn', onClick: () => window.open(PERSONAL.linkedin, '_blank', 'noopener,noreferrer') },
          { separator: true },
          { label: t.xp?.apps?.projects?.title ?? 'My Projects', onClick: () => openApp('projects') },
        ],
      },
      {
        label: t.xp?.menus?.help ?? 'Help',
        items: [
          {
            label: ieLabels.about ?? 'About Internet Explorer',
            onClick: () =>
              showDialog({
                title: ieLabels.about ?? 'About Internet Explorer',
                icon: 'ie',
                message: ieLabels.aboutText ?? 'Rohan XP · Internet Explorer 6-inspired shell. All pages are part of this portfolio.',
                buttons: [{ label: t.xp?.common?.ok ?? 'OK', value: true, default: true }],
              }),
          },
        ],
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, browserLabels, ieLabels, favorites, path, history, loading, address]
  )

  const links = [
    { path: '/', label: browserLabels.home },
    { path: '/articles', label: ieLabels.articlesTitle ?? 'Articles' },
    { path: '/notes', label: ieLabels.notesTitle ?? 'Notes' },
    { path: '/journey', label: ieLabels.journeyTitle ?? 'Journey' },
    { path: '/profiles', label: ieLabels.profilesTitle ?? 'Profiles' },
  ]

  return (
    <div className="ie-app">
      <MenuBar menus={menus} ariaLabel={ieLabels.menuLabel ?? 'Internet Explorer menu'} />

      <div className="xp-toolbar ie-toolbar">
        <button type="button" className="xp-tool-btn" onClick={goBack} disabled={history.index === 0} title={browserLabels.back}>
          <XpIcon name="back" size={20} />
          <span>{browserLabels.back}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={goForward} disabled={history.index >= history.stack.length - 1} title={browserLabels.forward}>
          <XpIcon name="forward" size={20} />
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => setLoading(false)} disabled={!loading} title={browserLabels.stop}>
          <XpIcon name="stop" size={20} />
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => setHistory((current) => ({ ...current }))} title={browserLabels.refresh}>
          <XpIcon name="refresh" size={20} />
        </button>
        <button type="button" className="xp-tool-btn" onClick={goHome} title={browserLabels.home}>
          <XpIcon name="home" size={20} />
        </button>
        <span className="xp-tool-sep" />
        <button type="button" className="xp-tool-btn" onClick={() => setFindOpen((current) => !current)} aria-pressed={findOpen} title={browserLabels.search}>
          <XpIcon name="search" size={20} />
          <span>{browserLabels.search}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={(event) => openMenu(event, 'favorites')} title={browserLabels.favorites}>
          <XpIcon name="star" size={20} />
          <span>{browserLabels.favorites}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={(event) => openMenu(event, 'history')} title={browserLabels.history}>
          <XpIcon name="history" size={20} />
        </button>
        <span className="xp-tool-sep" />
        <button type="button" className="xp-tool-btn" onClick={() => openApp('contact')} title={browserLabels.mail}>
          <XpIcon name="mail" size={20} />
          <span>{browserLabels.mail}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={printPage} title={browserLabels.print}>
          <XpIcon name="print" size={20} />
        </button>
      </div>

      <form className="xp-addressbar ie-addressbar" onSubmit={submitAddress}>
        <span className="xp-address-label">{browserLabels.address}</span>
        <span className="xp-address-field">
          <XpIcon name="ie" size={16} />
          <input
            value={addressInput}
            onChange={(event) => setAddressInput(event.target.value)}
            onFocus={() => setAddressFocused(true)}
            onBlur={() => setAddressFocused(false)}
            aria-label={browserLabels.address}
            spellCheck="false"
            autoComplete="off"
          />
          <button type="submit" className="xp-address-go" aria-label={browserLabels.go} title={browserLabels.go}>
            <XpIcon name="forward" size={16} />
          </button>
        </span>
      </form>

      <div className="ie-linksbar">
        <span className="ie-links-label">{browserLabels.links} »</span>
        {links.map((link) => (
          <button
            key={link.path}
            type="button"
            className={`ie-link-btn ${path === link.path ? 'is-current' : ''}`}
            onClick={() => navigate(link.path)}
          >
            {link.label}
          </button>
        ))}
      </div>

      {findOpen && (
        <form className="ie-findbar" onSubmit={findNext}>
          <XpIcon name="search" size={16} />
          <input
            className="xp-input"
            value={findQuery}
            onChange={(event) => setFindQuery(event.target.value)}
            placeholder={browserLabels.findPlaceholder}
            aria-label={browserLabels.findPlaceholder}
            autoFocus
          />
          <button type="submit" className="xp-btn">
            {browserLabels.findNext}
          </button>
          <button type="button" className="xp-btn" onClick={() => setFindOpen(false)} aria-label={browserLabels.closeFind}>
            ×
          </button>
        </form>
      )}

      <div className="ie-content" ref={contentRef}>
        {path === ERROR_PATH ? (
          <ErrorPage
            address={errorAddress}
            onHome={goHome}
            onBack={goBack}
            canGoBack={history.index > 0}
          />
        ) : currentPage?.type === 'home' ? (
          <HomePage onNavigate={navigate} openApp={openApp} />
        ) : currentPage?.type === 'articles' ? (
          <ArticlesPage onNavigate={navigate} />
        ) : currentPage?.type === 'article' ? (
          <ArticlePage projectId={currentPage.projectId} onNavigate={navigate} />
        ) : currentPage?.type === 'notes' ? (
          <NotesPage onNavigate={navigate} />
        ) : currentPage?.type === 'note' ? (
          <NotePage note={currentPage.note} language={language} onNavigate={navigate} />
        ) : currentPage?.type === 'journey' ? (
          <JourneyPage onNavigate={navigate} />
        ) : currentPage?.type === 'profiles' ? (
          <ProfilesPage openApp={openApp} />
        ) : (
          <ErrorPage address={address} onHome={goHome} onBack={goBack} canGoBack={history.index > 0} />
        )}
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg">
          <XpIcon name="ie" size={14} /> {browserLabels.internetZone}
        </span>
        <span className="xp-status-seg xp-status-seg-grow" aria-live="polite">
          {loading ? `${browserLabels.opening} ${address}` : statusOverride || browserLabels.done}
        </span>
        <span className="xp-status-seg" style={{ width: 120 }}>
          <span className={`ie-progress ${loading ? 'is-loading' : ''}`} aria-hidden="true" />
        </span>
      </div>

      {menu && (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          items={menu.items}
          label={menu.label}
          onClose={() => setMenu(null)}
        />
      )}
    </div>
  )
}

/* ── Pages ────────────────────────────────────────────────────── */

function HomePage({ onNavigate, openApp }) {
  const { t } = useLanguage()
  const labels = t.xp?.ie ?? {}
  return (
    <article className="ie-page ie-home">
      <div className="ie-marquee" aria-hidden="true">
        <span>★ Welcome to Rohan XP ★ Data Science · Machine Learning · AI ★ Portfolio Edition ★</span>
      </div>
      <h1 className="ie-home-title">Sai Rohan Reddy&apos;s Home Page</h1>
      <p className="ie-home-sub">
        B.Tech CSE 2026 · St. Martin&apos;s Engineering College · Telangana, India
      </p>
      <hr />
      <div className="ie-home-layout">
        <aside className="ie-home-sidebar">
          <div className="ie-nav-box">
            <div className="ie-nav-title">Navigation</div>
            <ul>
              <li><button type="button" onClick={() => onNavigate('/articles')}>{labels.articlesTitle ?? 'Articles'}</button></li>
              <li><button type="button" onClick={() => onNavigate('/notes')}>{labels.notesTitle ?? 'Learning Notes'}</button></li>
              <li><button type="button" onClick={() => onNavigate('/journey')}>{labels.journeyTitle ?? 'AI Learning Journey'}</button></li>
              <li><button type="button" onClick={() => onNavigate('/profiles')}>{labels.profilesTitle ?? 'Profiles'}</button></li>
              <li><button type="button" onClick={() => openApp('projects')}>{t.xp?.apps?.projects?.title ?? 'My Projects'}</button></li>
              <li><button type="button" onClick={() => openApp('contact')}>{t.xp?.apps?.contact?.title ?? 'Contact'}</button></li>
            </ul>
          </div>
          <div className="ie-badge-box">
            <XpIcon name="flag" size={26} />
            <span>Rohan XP<br />Portfolio Edition</span>
          </div>
          <div className="ie-nav-box">
            <div className="ie-nav-title">{labels.contactBox ?? 'Contact'}</div>
            <a href={`mailto:${PERSONAL.email}`} className="ie-plain-link">{PERSONAL.email}</a>
            <ExternalLink href={PERSONAL.github}>GitHub</ExternalLink>
            <ExternalLink href={PERSONAL.linkedin}>LinkedIn</ExternalLink>
          </div>
        </aside>

        <div className="ie-home-main">
          <div className="ie-welcome-row">
            <img src={PERSONAL.photoUrl} alt={t.hero.photoAlt} className="ie-photo" />
            <div>
              <h2>{labels.welcomeHeading ?? 'Welcome!'}</h2>
              <p>{t.hero.intro}</p>
            </div>
          </div>

          <h2>{labels.whatsNew ?? "What's New"}</h2>
          <ul className="ie-news-list">
            {PROJECTS_META.map((project) => (
              <li key={project.id}>
                <button type="button" className="ie-text-link" onClick={() => onNavigate(`/articles/${project.id}`)}>
                  {project.name}
                </button>{' '}
                — {t.projects.reports[project.id].tagline}
              </li>
            ))}
          </ul>

          <h2>{labels.quickLinks ?? 'Quick Links'}</h2>
          <p className="ie-quick-links">
            <button type="button" className="ie-text-link" onClick={() => onNavigate('/articles')}>{labels.articlesTitle ?? 'Articles'}</button>
            {' · '}
            <button type="button" className="ie-text-link" onClick={() => onNavigate('/notes')}>{labels.notesTitle ?? 'Learning Notes'}</button>
            {' · '}
            <button type="button" className="ie-text-link" onClick={() => onNavigate('/journey')}>{labels.journeyTitle ?? 'AI Learning Journey'}</button>
            {' · '}
            <button type="button" className="ie-text-link" onClick={() => onNavigate('/profiles')}>{labels.profilesTitle ?? 'Profiles'}</button>
          </p>

          <div className="ie-notice">
            <strong>{labels.noticeTitle ?? 'About this site'}</strong>
            <p>
              {labels.noticeText ??
                'This personal home page is part of the Rohan XP desktop portfolio. Every project and article here is real work from the portfolio; nothing is a placeholder.'}
            </p>
          </div>
        </div>
      </div>
      <hr />
      <footer className="ie-page-footer">
        © 2026 Sai Rohan Reddy · {labels.bestViewed ?? 'Best viewed at 1024 × 768'} ·{' '}
        <a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a>
      </footer>
    </article>
  )
}

function ArticlesPage({ onNavigate }) {
  const { t } = useLanguage()
  const labels = t.xp?.ie ?? {}
  return (
    <article className="ie-page">
      <h1>{labels.articlesTitle ?? 'Articles'}</h1>
      <p className="ie-lede">
        {labels.articlesIntro ??
          'Case studies from the project files: the problem, the solution and the stack behind each build.'}
      </p>
      <div className="ie-article-list">
        {PROJECTS_META.map((project) => (
          <section key={project.id} className="ie-article-card">
            <div className="ie-article-card-head">
              <XpIcon name="projects" size={30} />
              <div>
                <h2>
                  <button type="button" className="ie-text-link" onClick={() => onNavigate(`/articles/${project.id}`)}>
                    {project.name}
                  </button>
                </h2>
                <p>{t.projects.reports[project.id].tagline}</p>
              </div>
            </div>
            <div className="ie-article-meta">
              <span>{t.projects.categories[project.id]}</span>
              <span>{project.year}</span>
              <span>{t.projects.metrics[project.id]}</span>
            </div>
            <button type="button" className="ie-read-more" onClick={() => onNavigate(`/articles/${project.id}`)}>
              {labels.readMore ?? 'Read the case study'} »
            </button>
          </section>
        ))}
      </div>
      <p className="ie-page-footer-links">
        <button type="button" className="ie-text-link" onClick={() => onNavigate('/')}>« {t.browser.home}</button>
      </p>
    </article>
  )
}

function ArticlePage({ projectId, onNavigate }) {
  const { t } = useLanguage()
  const project = PROJECTS_META.find((item) => item.id === projectId)
  const report = t.projects.reports[projectId]
  if (!project || !report) return null
  const labels = t.xp?.ie ?? {}
  return (
    <article className="ie-page">
      <p className="ie-breadcrumb">
        <button type="button" className="ie-text-link" onClick={() => onNavigate('/articles')}>
          {labels.articlesTitle ?? 'Articles'}
        </button>{' '}
        » {project.name}
      </p>
      <h1>{project.name}</h1>
      <p className="ie-lede">{report.tagline}</p>

      <table className="ie-meta-table">
        <tbody>
          <tr>
            <th>{t.projects.categoryLabel}</th>
            <td>{t.projects.categories[project.id]}</td>
            <th>{t.projects.yearLabel}</th>
            <td>{project.year}</td>
          </tr>
          <tr>
            <th>{t.projects.metricLabel}</th>
            <td>{t.projects.metrics[project.id]}</td>
            <th>{t.projects.stackLabel}</th>
            <td>{project.technologies.join(', ')}</td>
          </tr>
        </tbody>
      </table>

      <ProjectFigure kind={project.figure} caption={`${project.name} — ${report.tagline}`} />

      <h2>{t.projects.problemLabel}</h2>
      <p>{report.problem}</p>

      <h2>{t.projects.solutionLabel}</h2>
      <p>{report.solution}</p>

      <div className="ie-stack-row">
        {project.technologies.map((tech) => (
          <span key={tech} className="xp-badge">{tech}</span>
        ))}
      </div>

      <p className="ie-actions-row">
        <a className="ie-button" href={project.github} target="_blank" rel="noreferrer">
          {t.projects.githubCta}
        </a>
        <button type="button" className="ie-button" onClick={() => onNavigate('/articles')}>
          ← {labels.articlesTitle ?? 'Articles'}
        </button>
      </p>
    </article>
  )
}

function NotesPage({ onNavigate }) {
  const { t, language } = useLanguage()
  const labels = t.xp?.ie ?? {}
  return (
    <article className="ie-page">
      <h1>{labels.notesTitle ?? 'Learning Notes'}</h1>
      <p className="ie-lede">
        {labels.notesIntro ??
          'First-person notes on the tools and methods used across the projects: what each skill is, how it is used, and what is being learned next.'}
      </p>
      {SKILL_CATEGORIES.map((category) => (
        <section key={category.key} className="ie-note-group">
          <h2>{t.skills.categories[category.key]}</h2>
          <ul className="ie-note-list">
            {category.items.map((skill) => {
              const note = NOTE_INDEX.find((item) => item.category === category.key && item.skill === skill)
              return (
                <li key={skill}>
                  <button
                    type="button"
                    className="ie-text-link"
                    onClick={() => onNavigate(`/notes/${category.key}/${note.slug}`)}
                  >
                    {skill}
                  </button>
                  <span className="ie-note-sub">
                    {SKILL_DETAILS[category.key]?.[skill]?.[language]?.subtitle ??
                      SKILL_DETAILS[category.key]?.[skill]?.en?.subtitle}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      <p className="ie-page-footer-links">
        <button type="button" className="ie-text-link" onClick={() => onNavigate('/')}>« {t.browser.home}</button>
      </p>
    </article>
  )
}

function NotePage({ note, language, onNavigate }) {
  const { t } = useLanguage()
  const detail = SKILL_DETAILS[note.category]?.[note.skill]?.[language] ?? SKILL_DETAILS[note.category]?.[note.skill]?.en
  if (!detail) return null
  const headings = t.skills.notepad.headings
  const related = PROJECTS_META.filter((project) =>
    project.technologies.some((tech) => tech.toLowerCase() === note.skill.toLowerCase())
  )
  return (
    <article className="ie-page">
      <p className="ie-breadcrumb">
        <button type="button" className="ie-text-link" onClick={() => onNavigate('/notes')}>
          {t.xp?.ie?.notesTitle ?? 'Learning Notes'}
        </button>{' '}
        » {t.skills.categories[note.category]} » {note.skill}
      </p>
      <h1>{note.skill}</h1>
      <p className="ie-lede">{detail.subtitle}</p>
      {detail.paragraphs.map((paragraph, index) => (
        <section key={index}>
          <h2>{headings[index] ?? ''}</h2>
          <p>{paragraph}</p>
        </section>
      ))}
      {related.length > 0 && (
        <div className="ie-related">
          <h2>{t.xp?.ie?.relatedProjects ?? 'Related projects'}</h2>
          <ul>
            {related.map((project) => (
              <li key={project.id}>
                <button type="button" className="ie-text-link" onClick={() => onNavigate(`/articles/${project.id}`)}>
                  {project.name}
                </button>{' '}
                — {t.projects.categories[project.id]}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="ie-page-footer-links">
        <button type="button" className="ie-text-link" onClick={() => onNavigate('/notes')}>
          « {t.xp?.ie?.notesTitle ?? 'Learning Notes'}
        </button>
      </p>
    </article>
  )
}

function JourneyPage({ onNavigate }) {
  const { t } = useLanguage()
  const labels = t.xp?.ie ?? {}
  return (
    <article className="ie-page">
      <h1>{labels.journeyTitle ?? 'AI Learning Journey'}</h1>
      <p className="ie-lede">{t.hero.headline}</p>
      {t.about.paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <h2>{labels.focusAreas ?? 'Focus areas'}</h2>
      <ul className="ie-journey-list">
        {[
          { title: 'Data Science', text: labels.focusData ?? 'Exploratory analysis, statistics and measurable results.' },
          { title: 'Machine Learning', text: labels.focusMl ?? 'Supervised and unsupervised workflows, evaluation.' },
          { title: 'Deep Learning', text: labels.focusDl ?? 'Computer vision and neural network pipelines.' },
          { title: 'NLP & LLMs', text: labels.focusLlm ?? 'Language models, RAG and LangChain applications.' },
          { title: 'AI Security', text: labels.focusSecurity ?? 'Prompt-injection defense and LLM guardrails.' },
        ].map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong> — {item.text}
          </li>
        ))}
      </ul>
      <p className="ie-actions-row">
        <button type="button" className="ie-button" onClick={() => onNavigate('/notes')}>
          {labels.notesTitle ?? 'Learning Notes'}
        </button>
        <button type="button" className="ie-button" onClick={() => onNavigate('/articles')}>
          {labels.articlesTitle ?? 'Articles'}
        </button>
      </p>
    </article>
  )
}

function ProfilesPage({ openApp }) {
  const { t } = useLanguage()
  const labels = t.xp?.ie ?? {}
  return (
    <article className="ie-page">
      <h1>{labels.profilesTitle ?? 'Profiles'}</h1>
      <p className="ie-lede">{labels.profilesIntro ?? 'Find the portfolio and the person behind it elsewhere on the web.'}</p>
      <div className="ie-profile-grid">
        <div className="ie-profile-card">
          <XpIcon name="ie" size={36} />
          <h2>GitHub</h2>
          <p>{PERSONAL.github.replace('https://', '')}</p>
          <ExternalLink href={PERSONAL.github} className="ie-button">Open profile</ExternalLink>
        </div>
        <div className="ie-profile-card">
          <XpIcon name="contact" size={36} />
          <h2>LinkedIn</h2>
          <p>{PERSONAL.linkedin.replace('https://', '')}</p>
          <ExternalLink href={PERSONAL.linkedin} className="ie-button">Open profile</ExternalLink>
        </div>
        <div className="ie-profile-card">
          <XpIcon name="mail" size={36} />
          <h2>Email</h2>
          <p>{PERSONAL.email}</p>
          <a href={`mailto:${PERSONAL.email}`} className="ie-button">Write a message</a>
        </div>
        <div className="ie-profile-card">
          <XpIcon name="resume" size={36} />
          <h2>{t.xp?.apps?.resume?.title ?? 'Resume'}</h2>
          <p>PDF</p>
          <button type="button" className="ie-button" onClick={() => openApp('resume')}>
            {labels.openResume ?? 'Open resume'}
          </button>
        </div>
      </div>
    </article>
  )
}

function ErrorPage({ address, onHome, onBack, canGoBack }) {
  const { t } = useLanguage()
  const labels = t.xp?.ie ?? {}
  return (
    <article className="ie-page ie-error-page">
      <h1>{t.browser.cannotDisplayTitle}</h1>
      <p>{t.browser.cannotDisplayBody}</p>
      <p className="ie-error-address">{address}</p>
      <ul className="ie-error-tips">
        <li>{labels.errorTip1 ?? 'Check that the address is spelled correctly.'}</li>
        <li>{labels.errorTip2 ?? 'Use the Links bar to open a known page.'}</li>
      </ul>
      <p className="ie-actions-row">
        {canGoBack && (
          <button type="button" className="ie-button" onClick={onBack}>
            ← {t.browser.backToPrevious}
          </button>
        )}
        <button type="button" className="ie-button" onClick={onHome}>
          {t.browser.home}
        </button>
        {/^https?:\/\//i.test(address) && (
          <a href={address} target="_blank" rel="noreferrer" className="ie-button">
            {labels.openExternally ?? 'Open in a new tab'}
          </a>
        )}
      </p>
    </article>
  )
}
