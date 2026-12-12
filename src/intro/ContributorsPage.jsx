import { useEffect } from 'react'
import { CONTRIBUTORS } from '../data/contributors'

/* Rules written on the page - Japanese with the English translation below. */
const RULES = [
  {
    jp: '名前を書かれた者は、必ず貢献しなければならない。',
    en: 'The one whose name is written here must contribute.',
  },
  {
    jp: '名前を書かれた者は、この作品の一部となる。',
    en: 'The one whose name is written here becomes part of this work.',
  },
  {
    jp: 'このページに名が残る限り、その功績は消えない。',
    en: 'As long as the name remains on this page, its merit will not fade.',
  },
]

/*
 * Death Note inspired contributors page, opened from the desk drawer.
 * Names and LinkedIn links come from src/data/contributors.js.
 */
export default function ContributorsPage({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="dn-overlay" role="dialog" aria-modal="true" aria-label="Contributors">
      <div className="dn-book">
        <div className="dn-spine" aria-hidden="true" />
        <div className="dn-page">
          <button type="button" className="dn-close" onClick={onClose} aria-label="Close contributors page">
            ×
          </button>
          <h2 className="dn-title">DEATH NOTE</h2>
          <p className="dn-subtitle">Contributors</p>
          <ul className="dn-list">
            {CONTRIBUTORS.length === 0 && <li className="dn-empty">The names will be written here…</li>}
            {CONTRIBUTORS.map((person) => (
              <li key={person.name} className="dn-entry">
                <span className="dn-name">{person.name}</span>
                {person.linkedin && (
                  <a className="dn-link" href={person.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                )}
              </li>
            ))}
            {Array.from({ length: Math.max(0, 6 - CONTRIBUTORS.length) }, (_, i) => (
              <li key={`blank-${i}`} className="dn-blank" aria-hidden="true" />
            ))}
          </ul>
          <div className="dn-rules">
            {RULES.map((rule, i) => (
              <p key={i} className="dn-rule-line">
                <span className="dn-rule-jp">
                  {i + 1}. {rule.jp}
                </span>
                <span className="dn-rule-en">{rule.en}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
