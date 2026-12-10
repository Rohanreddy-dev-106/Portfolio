import { useRef, useState } from 'react'
import XpIcon from '../os/icons/XpIcon'
import MenuBar from '../os/MenuBar'
import { useLanguage } from '../i18n/LanguageContext'
import { useWindows } from '../os/WindowManager'
import { useContactForm } from '../hooks/useContactForm'
import { PERSONAL } from '../data/portfolioData'
import { copyText, ExternalLink } from './shared'

const FOLDERS = ['contacts', 'inbox', 'outbox', 'sent', 'deleted']

export default function ContactApp({ windowId }) {
  const { t } = useLanguage()
  const { closeWindow } = useWindows()
  const { form, status, handleChange, handleSubmit, reset } = useContactForm()
  const labels = t.xp?.contactApp ?? {}
  const formLabels = t.contact.form
  const formRef = useRef(null)
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const [folder, setFolder] = useState('contacts')
  const [fieldErrors, setFieldErrors] = useState({})
  const [copied, setCopied] = useState('')

  const onFieldChange = (event) => {
    handleChange(event)
    if (fieldErrors[event.target.name]) {
      setFieldErrors((current) => ({ ...current, [event.target.name]: null }))
    }
  }

  const validate = () => {
    const errors = {}
    if (!form.name.trim()) errors.name = formLabels.validationName
    if (!form.email.trim()) errors.email = formLabels.validationEmailRequired
    else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = formLabels.validationEmailInvalid
    if (!form.message.trim()) errors.message = formLabels.validationMessage
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    handleSubmit(event)
  }

  const flashCopied = (message) => {
    setCopied(message)
    window.setTimeout(() => setCopied(''), 2400)
  }

  const clearFields = () => {
    reset()
    setFieldErrors({})
    nameRef.current?.focus()
  }

  const copyEmail = async () => {
    const ok = await copyText(PERSONAL.email)
    flashCopied(ok ? labels.copied ?? 'Email copied' : labels.copyFailed ?? 'Copy failed')
  }

  const sendFromToolbar = () => {
    if (folder !== 'contacts') {
      setFolder('contacts')
      window.setTimeout(() => formRef.current?.requestSubmit(), 50)
      return
    }
    formRef.current?.requestSubmit()
  }

  const statusMessage =
    status === 'sending'
      ? formLabels.sending
      : status === 'success'
        ? formLabels.success
        : status === 'error'
          ? formLabels.errorDefault
          : typeof status === 'object' && status?.msg
            ? status.msg
            : ''

  const statusKind =
    status === 'success' ? 'success' : status === 'error' || typeof status === 'object' ? 'error' : 'info'

  const menus = [
    {
      label: t.xp?.menus?.file ?? 'File',
      items: [
        { label: labels.newMessage ?? 'New Message', onClick: () => { setFolder('contacts'); nameRef.current?.focus() } },
        { separator: true },
        { label: t.window?.close ?? 'Close', onClick: () => closeWindow(windowId) },
      ],
    },
    {
      label: t.xp?.menus?.edit ?? 'Edit',
      items: [{ label: labels.copyEmail ?? 'Copy email address', onClick: copyEmail }],
    },
    {
      label: t.xp?.menus?.view ?? 'View',
      items: FOLDERS.map((id) => ({
        label: labels.folders?.[id] ?? id,
        checked: folder === id,
        onClick: () => setFolder(id),
      })),
    },
    {
      label: t.xp?.menus?.tools ?? 'Tools',
      items: [
        { label: labels.github ?? 'GitHub', onClick: () => window.open(PERSONAL.github, '_blank', 'noopener,noreferrer') },
        { label: labels.linkedin ?? 'LinkedIn', onClick: () => window.open(PERSONAL.linkedin, '_blank', 'noopener,noreferrer') },
        { label: labels.openResume ?? 'Open resume', onClick: () => window.open(PERSONAL.resumeUrl, '_blank', 'noopener,noreferrer') },
      ],
    },
    {
      label: labels.messageMenu ?? 'Message',
      items: [
        { label: formLabels.submit, onClick: sendFromToolbar },
        { label: labels.clear ?? 'Clear fields', onClick: clearFields },
      ],
    },
    {
      label: t.xp?.menus?.help ?? 'Help',
      items: [{ label: labels.help ?? 'Contact help', onClick: () => setFolder('contacts') }],
    },
  ]

  return (
    <div className="contact-app">
      <MenuBar menus={menus} ariaLabel={labels.menuLabel ?? 'Contact menu'} />

      <div className="xp-toolbar">
        <button type="button" className="xp-tool-btn" onClick={sendFromToolbar}>
          <XpIcon name="mail" size={20} />
          <span>{formLabels.submit}</span>
        </button>
        <span className="xp-tool-sep" />
        <button type="button" className="xp-tool-btn" onClick={() => setFolder('contacts')} aria-pressed={folder === 'contacts'}>
          <XpIcon name="user" size={20} />
          <span>{labels.addressBook ?? 'Address Book'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => emailRef.current?.focus()}>
          <XpIcon name="search" size={20} />
          <span>{labels.find ?? 'Find'}</span>
        </button>
        <span className="xp-tool-sep" />
        <button type="button" className="xp-tool-btn" onClick={copyEmail}>
          <XpIcon name="fileTxt" size={20} />
          <span>{labels.copyEmail ?? 'Copy email'}</span>
        </button>
        <button type="button" className="xp-tool-btn" onClick={() => window.open(PERSONAL.github, '_blank', 'noopener,noreferrer')}>
          <XpIcon name="ie" size={20} />
          <span>GitHub</span>
        </button>
      </div>

      <div className="contact-body">
        <aside className="contact-folders">
          <div className="contact-folders-head">
            <XpIcon name="contact" size={22} /> Outlook Express
          </div>
          <ul className="contact-folder-list">
            {FOLDERS.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  className={`contact-folder ${folder === id ? 'is-active' : ''}`}
                  onClick={() => setFolder(id)}
                  aria-current={folder === id ? 'true' : undefined}
                >
                  <XpIcon name={id === 'contacts' ? 'user' : 'mail'} size={16} />
                  <span>{labels.folders?.[id] ?? id}</span>
                  <span className="contact-folder-count">{id === 'contacts' ? 3 : 0}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="contact-folders-foot">
            <button type="button" className="xp-task-link" onClick={copyEmail}>
              {labels.copyEmail ?? 'Copy email address'}
            </button>
            <a className="xp-task-link" href={`mailto:${PERSONAL.email}`}>
              {formLabels.emailLabel}
            </a>
          </div>
        </aside>

        <main className="contact-main">
          {folder !== 'contacts' ? (
            <div className="contact-empty-folder">
              <XpIcon name="mail" size={54} />
              <h2>{labels.folders?.[folder] ?? folder}</h2>
              <p>{labels.emptyFolder ?? 'There are no items in this view.'}</p>
              <button type="button" className="xp-btn" onClick={() => setFolder('contacts')}>
                {labels.newMessage ?? 'New Message'}
              </button>
            </div>
          ) : (
            <div className="contact-content">
              <section className="contact-card">
                <div className="contact-card-head">
                  <div className="contact-card-avatar" aria-hidden="true">
                    <XpIcon name="user" size={40} />
                  </div>
                  <div>
                    <h1>Sai Rohan Reddy</h1>
                    <p>{t.hero.headline}</p>
                  </div>
                </div>
                <dl className="contact-card-details">
                  <div>
                    <dt>{t.contact.emailLabel}</dt>
                    <dd>
                      <a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a>
                      <button type="button" className="contact-copy-mini" onClick={copyEmail} title={labels.copyEmail ?? 'Copy email'}>
                        <XpIcon name="fileTxt" size={14} />
                      </button>
                    </dd>
                  </div>
                  <div>
                    <dt>{t.contact.linkedinLabel}</dt>
                    <dd><ExternalLink href={PERSONAL.linkedin}>{t.contact.linkedinDisplay}</ExternalLink></dd>
                  </div>
                  <div>
                    <dt>{t.contact.githubLabel}</dt>
                    <dd><ExternalLink href={PERSONAL.github}>{t.contact.githubDisplay}</ExternalLink></dd>
                  </div>
                </dl>
                {copied && <div className="contact-copied" role="status">{copied}</div>}
              </section>

              <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate>
                <div className="contact-form-head">
                  <XpIcon name="mail" size={20} />
                  <strong>{labels.composeTitle ?? 'New Message'}</strong>
                  <span className="contact-form-to">
                    {labels.to ?? 'To'}: Sai Rohan Reddy &lt;{PERSONAL.email}&gt;
                  </span>
                </div>

                <div className="contact-form-row">
                  <label className="contact-field">
                    <span>{formLabels.nameLabel}</span>
                    <input
                      ref={nameRef}
                      className="xp-input"
                      name="name"
                      value={form.name}
                      onChange={onFieldChange}
                      placeholder={formLabels.namePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name)}
                      autoComplete="name"
                    />
                    {fieldErrors.name && <span className="contact-error">{fieldErrors.name}</span>}
                  </label>
                  <label className="contact-field">
                    <span>{formLabels.emailLabel}</span>
                    <input
                      ref={emailRef}
                      className="xp-input"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={onFieldChange}
                      placeholder={formLabels.emailPlaceholder}
                      aria-invalid={Boolean(fieldErrors.email)}
                      autoComplete="email"
                    />
                    {fieldErrors.email && <span className="contact-error">{fieldErrors.email}</span>}
                  </label>
                </div>

                <label className="contact-field">
                  <span>{formLabels.subjectLabel}</span>
                  <input
                    className="xp-input"
                    name="subject"
                    value={form.subject}
                    onChange={onFieldChange}
                    placeholder={formLabels.subjectPlaceholder}
                  />
                </label>

                <label className="contact-field contact-field-message">
                  <span>{formLabels.messageLabel}</span>
                  <textarea
                    className="xp-textarea"
                    name="message"
                    value={form.message}
                    onChange={onFieldChange}
                    placeholder={formLabels.messagePlaceholder}
                    aria-invalid={Boolean(fieldErrors.message)}
                  />
                  {fieldErrors.message && <span className="contact-error">{fieldErrors.message}</span>}
                </label>

                <div className="contact-form-footer">
                  <button type="submit" className="xp-btn xp-btn-default" disabled={status === 'sending'}>
                    {status === 'sending' ? formLabels.sending : formLabels.submit}
                  </button>
                  <button type="button" className="xp-btn" onClick={clearFields}>
                    {labels.clear ?? 'Clear'}
                  </button>
                  <span className="contact-form-hint">
                    {labels.formHint ?? 'Messages are delivered by EmailJS.'}
                  </span>
                </div>

                {statusMessage && (
                  <div className={`contact-status contact-status-${statusKind}`} role="status" aria-live="polite">
                    <XpIcon name={statusKind === 'success' ? 'info' : statusKind === 'error' ? 'error' : 'mail'} size={18} />
                    <span>{statusMessage}</span>
                  </div>
                )}
              </form>
            </div>
          )}
        </main>
      </div>

      <div className="xp-statusbar">
        <span className="xp-status-seg xp-status-seg-grow">
          {status === 'sending' ? formLabels.sending : labels.ready ?? 'Ready'}
        </span>
        <span className="xp-status-seg">{labels.encryption ?? 'No encryption (portfolio demo)'}</span>
      </div>
    </div>
  )
}
