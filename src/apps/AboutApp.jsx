import { useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { ACADEMIC_RECORDS, PERSONAL } from '../data/portfolioData'
import { formatScore } from '../i18n/formatDate'
import { ExternalLink } from './shared'

const TAB_IDS = ['general', 'education', 'interests', 'career']

export default function AboutApp() {
  const { t, language } = useLanguage()
  const { openApp } = useWindows()
  const [tab, setTab] = useState('general')
  const labels = t.xp?.about ?? {}

  const tabLabels = {
    general: labels.general ?? 'General',
    education: labels.education ?? 'Education',
    interests: labels.interests ?? 'Interests',
    career: labels.career ?? 'Career',
  }

  const onTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % TAB_IDS.length
        : (index - 1 + TAB_IDS.length) % TAB_IDS.length
    setTab(TAB_IDS[nextIndex])
    document.getElementById(`about-tab-${TAB_IDS[nextIndex]}`)?.focus()
  }

  return (
    <div className="about-app">
      <div className="about-sidebar">
        <div className="about-sidebar-brand">
          <XpIcon name="flag" size={30} />
          <span>
            Rohan <strong>XP</strong>
          </span>
        </div>
        <img src={PERSONAL.photoUrl} alt={t.hero.photoAlt} className="about-sidebar-photo" />
        <div className="about-sidebar-name">{PERSONAL.name}</div>
        <div className="about-sidebar-role">{t.hero.headline}</div>
        <div className="about-sidebar-meta">
          <span>B.Tech CSE</span>
          <span>2026</span>
          <span>CGPA {formatScore(PERSONAL.cgpa, language)}</span>
        </div>
      </div>

      <div className="about-main">
        <div className="xp-tabs about-tabs" role="tablist" aria-label={labels.tabs ?? 'About sections'}>
          {TAB_IDS.map((id, index) => (
            <button
              key={id}
              id={`about-tab-${id}`}
              type="button"
              role="tab"
              className="xp-tab"
              aria-selected={tab === id}
              aria-controls={`about-panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              {tabLabels[id]}
            </button>
          ))}
        </div>

        <div
          className="about-panel"
          id={`about-panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`about-tab-${tab}`}
        >
          {tab === 'general' && (
            <div className="about-tab-content">
              <div className="about-system">
                <div className="about-photo-frame">
                  <img src={PERSONAL.photoUrl} alt={t.hero.photoAlt} className="about-photo" />
                  <span className="about-photo-caption">{t.hero.figureCaption}</span>
                </div>
                <dl className="about-fields">
                  <div className="about-field">
                    <dt>{labels.system ?? 'System:'}</dt>
                    <dd>
                      <strong>Rohan XP Professional</strong>
                      <br />
                      <span className="xp-muted">{labels.portfolioEdition ?? 'Portfolio Edition'} · Version 2026</span>
                    </dd>
                  </div>
                  <div className="about-field">
                    <dt>{labels.registeredTo ?? 'Registered to:'}</dt>
                    <dd>{PERSONAL.fullName}</dd>
                  </div>
                  <div className="about-field">
                    <dt>{labels.computer ?? 'Computer:'}</dt>
                    <dd>
                      B.Tech in Computer Science Engineering (2026)
                      <br />
                      <span className="xp-muted">{PERSONAL.college}</span>
                    </dd>
                  </div>
                  <div className="about-field">
                    <dt>{labels.contact ?? 'Contact:'}</dt>
                    <dd className="about-contact-links">
                      <a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a>
                      <ExternalLink href={PERSONAL.github}>GitHub</ExternalLink>
                      <ExternalLink href={PERSONAL.linkedin}>LinkedIn</ExternalLink>
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="about-intro">{t.hero.intro}</p>

              <div className="about-chip-row">
                {['Data Science', 'Machine Learning', 'Deep Learning', 'NLP', 'LLMs', 'AI Security'].map(
                  (chip) => (
                    <span key={chip} className="about-chip">
                      {chip}
                    </span>
                  )
                )}
              </div>

              <div className="about-actions">
                <button type="button" className="xp-btn" onClick={() => openApp('projects')}>
                  {labels.viewProjects ?? 'View projects'}
                </button>
                <button type="button" className="xp-btn" onClick={() => openApp('resume')}>
                  {labels.openResume ?? 'Open resume'}
                </button>
                <button type="button" className="xp-btn" onClick={() => openApp('contact')}>
                  {labels.contactMe ?? 'Contact me'}
                </button>
              </div>
            </div>
          )}

          {tab === 'education' && (
            <div className="about-tab-content">
              <p className="about-section-note">
                {labels.educationNote ?? 'Academic records, newest first.'}
              </p>
              <div className="about-records">
                {ACADEMIC_RECORDS.map((record) => {
                  const recordCopy = t.education.records[record.id]
                  return (
                    <div className="about-record" key={record.id}>
                      <XpIcon name="documents" size={34} />
                      <div className="about-record-main">
                        <strong>{recordCopy?.title ?? record.id}</strong>
                        <span>
                          {record.institution} · {record.location}
                        </span>
                        <span className="xp-muted">{recordCopy?.programme}</span>
                      </div>
                      <div className="about-record-score">
                        <span>{formatScore(record.score, language)}</span>
                        <small>
                          {record.year} ·{' '}
                          {record.status === 'expected'
                            ? t.education.expected
                            : t.education.completed}
                        </small>
                      </div>
                    </div>
                  )
                })}
              </div>
              <button type="button" className="xp-btn" onClick={() => openApp('experience')}>
                {labels.openExperience ?? 'Open experience timeline'}
              </button>
            </div>
          )}

          {tab === 'interests' && (
            <div className="about-tab-content">
              <h3 className="about-h3">{labels.learningJourney ?? 'Learning journey'}</h3>
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index} className="about-paragraph">
                  {paragraph}
                </p>
              ))}
              <h3 className="about-h3">{labels.focusAreas ?? 'Focus areas'}</h3>
              <div className="about-focus-grid">
                {[
                  { icon: 'projects', title: 'Data Science', text: labels.focusData ?? 'Exploratory analysis, statistics and measurable results.' },
                  { icon: 'skills', title: 'Machine Learning', text: labels.focusMl ?? 'Supervised and unsupervised workflows, evaluation.' },
                  { icon: 'resume', title: 'Deep Learning', text: labels.focusDl ?? 'Computer vision and neural network pipelines.' },
                  { icon: 'ie', title: 'NLP & LLMs', text: labels.focusLlm ?? 'Language models, RAG and LangChain applications.' },
                  { icon: 'computer', title: 'AI Security', text: labels.focusSecurity ?? 'Prompt-injection defense and LLM guardrails.' },
                ].map((item) => (
                  <div className="about-focus-card" key={item.title}>
                    <XpIcon name={item.icon} size={26} />
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'career' && (
            <div className="about-tab-content">
              <h3 className="about-h3">{labels.objective ?? 'Career objective'}</h3>
              <p className="about-paragraph">{t.contact.cta}</p>
              <div className="about-career-box">
                <XpIcon name="experience" size={34} />
                <div>
                  <strong>{labels.openTo ?? 'Open to opportunities'}</strong>
                  <p>
                    {labels.openToText ??
                      'Data Science, Machine Learning and AI internship or entry-level roles. Reach out by email or through the contact form.'}
                  </p>
                </div>
              </div>
              <div className="about-actions">
                <button type="button" className="xp-btn xp-btn-default" onClick={() => openApp('contact')}>
                  {labels.contactMe ?? 'Contact me'}
                </button>
                <button type="button" className="xp-btn" onClick={() => openApp('resume')}>
                  {labels.openResume ?? 'Open resume'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
