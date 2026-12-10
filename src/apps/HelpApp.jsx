import { useMemo, useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { getDoc } from './docs'

const TOPIC_IDS = [
  'welcome',
  'help-desktop',
  'help-windows',
  'help-shortcuts',
  'help-display',
  'help-sound',
  'help-projects',
  'help-contact',
  'help-about',
]

export default function HelpApp() {
  const { t } = useLanguage()
  const { openApp } = useWindows()
  const labels = t.xp?.help ?? {}
  const [selected, setSelected] = useState('welcome')
  const [query, setQuery] = useState('')

  const docs = useMemo(
    () => TOPIC_IDS.map((id) => ({ id, ...getDoc(id, t) })),
    [t]
  )

  const filtered = query.trim()
    ? docs.filter((doc) =>
        `${doc.title} ${doc.content}`.toLowerCase().includes(query.trim().toLowerCase())
      )
    : docs

  const current = docs.find((doc) => doc.id === selected) ?? docs[0]

  return (
    <div className="help-app">
      <header className="help-header">
        <div className="help-brand">
          <XpIcon name="help" size={30} />
          <span>{labels.title ?? 'Help and Support'}</span>
        </div>
        <form className="help-search" onSubmit={(event) => event.preventDefault()}>
          <XpIcon name="search" size={18} />
          <input
            className="xp-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.searchPlaceholder ?? 'Search for help'}
            aria-label={labels.searchPlaceholder ?? 'Search for help'}
          />
          <button type="submit" className="xp-btn">
            {labels.search ?? 'Search'}
          </button>
        </form>
      </header>

      <div className="help-body">
        <nav className="help-nav" aria-label={labels.topics ?? 'Help topics'}>
          <div className="help-nav-title">{labels.pickTopic ?? 'Pick a Help topic'}</div>
          {filtered.length === 0 ? (
            <p className="help-no-results">{labels.noResults ?? 'No help topics match your search.'}</p>
          ) : (
            filtered.map((doc) => (
              <button
                key={doc.id}
                type="button"
                className={`help-nav-item ${current?.id === doc.id ? 'is-active' : ''}`}
                onClick={() => setSelected(doc.id)}
                aria-current={current?.id === doc.id ? 'true' : undefined}
              >
                <XpIcon name="fileTxt" size={18} />
                <span>{doc.title}</span>
              </button>
            ))
          )}

          <div className="help-nav-title help-nav-title-secondary">{labels.askSomeone ?? 'Ask someone'}</div>
          <button type="button" className="help-nav-item" onClick={() => openApp('contact')}>
            <XpIcon name="contact" size={18} />
            <span>{labels.contact ?? 'Contact Rohan'}</span>
          </button>
          <a className="help-nav-item" href="https://github.com/Rohanreddy-dev-106" target="_blank" rel="noreferrer">
            <XpIcon name="ie" size={18} />
            <span>GitHub</span>
          </a>
        </nav>

        <main className="help-content">
          {current && (
            <>
              <div className="help-content-head">
                <XpIcon name="help" size={36} />
                <div>
                  <h1>{current.title}</h1>
                  <p className="xp-muted xp-small">{labels.readingHint ?? 'Help topic from the Rohan XP documentation.'}</p>
                </div>
              </div>
              <pre className="help-doc">{current.content}</pre>
              <div className="help-actions">
                <button
                  type="button"
                  className="xp-btn"
                  onClick={() =>
                    openApp('notepad', { docId: current.id }, { instanceKey: current.id })
                  }
                >
                  {labels.openNotepad ?? 'Open in Notepad'}
                </button>
                <button type="button" className="xp-btn" onClick={() => openApp('settings')}>
                  {labels.displayProperties ?? 'Display Properties'}
                </button>
                <button type="button" className="xp-btn" onClick={() => openApp('contact')}>
                  {labels.contact ?? 'Contact'}
                </button>
              </div>
            </>
          )}
        </main>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {filtered.length} {labels.topicsCount ?? 'topics'}
        </span>
        <span className="xp-status-seg">Rohan XP · Portfolio Edition</span>
      </div>
    </div>
  )
}
