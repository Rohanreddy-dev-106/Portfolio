import { PERSONAL } from '../../data/portfolioData'
import { useLanguage } from '../../i18n/LanguageContext'
import { useContactForm } from '../../hooks/useContactForm'
import RetroWindow from '../ui/RetroWindow'
import styles from './Contact.module.css'

export default function Contact() {
  const { t } = useLanguage()
  const { form: fields, status, handleChange, handleSubmit } = useContactForm()

  const contactDetails = [
    {
      label: t.contact.emailLabel,
      value: PERSONAL.email,
      href: `mailto:${PERSONAL.email}`,
    },
    {
      label: t.contact.linkedinLabel,
      value: t.contact.linkedinDisplay,
      href: PERSONAL.linkedin,
      external: true,
    },
    {
      label: t.contact.githubLabel,
      value: t.contact.githubDisplay,
      href: PERSONAL.github,
      external: true,
    },
  ]

  const isSending = status === 'sending'
  const isSuccess = status === 'success'
  const isError = status === 'error' || (typeof status === 'object' && status?.type === 'error')
  const errorMsg = typeof status === 'object' ? status?.msg : t.contact.form.errorDefault

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <hr className="double-rule" />

        <div className={styles.body}>
          <div className="section-header">
            <span className="section-number">{t.contact.sectionNumber}</span>
            <h2 className="section-title">{t.contact.sectionTitle}</h2>
            <p className="section-intro">{t.contact.cta}</p>
          </div>

          <div className={styles.grid}>
            <RetroWindow
              title="CONTACTS.INI"
              meta={t.contact.contactsMeta}
              bodyClassName={styles.channelsBody}
            >
              <dl className={styles.channels}>
                {contactDetails.map((d) => (
                  <div key={d.label} className={styles.channelRow}>
                    <dt className={styles.channelLabel}>{d.label}</dt>
                    <dd className={styles.channelVal}>
                      <a
                        href={d.href}
                        className="doc-link"
                        target={d.external ? '_blank' : undefined}
                        rel={d.external ? 'noopener noreferrer' : undefined}
                      >
                        {d.value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </RetroWindow>

            <RetroWindow
              title={t.contact.formHeading}
              meta="SMTP"
              bodyClassName={styles.formBody}
            >
              <form className={styles.formWrap} onSubmit={handleSubmit} noValidate>
                <div className={styles.formRow}>
                  <FormField
                    id="contact-name"
                    label={t.contact.form.nameLabel}
                    name="name"
                    type="text"
                    placeholder={t.contact.form.namePlaceholder}
                    value={fields.name}
                    onChange={handleChange}
                  />
                  <FormField
                    id="contact-email"
                    label={t.contact.form.emailLabel}
                    name="email"
                    type="email"
                    placeholder={t.contact.form.emailPlaceholder}
                    value={fields.email}
                    onChange={handleChange}
                  />
                </div>

                <FormField
                  id="contact-subject"
                  label={t.contact.form.subjectLabel}
                  name="subject"
                  type="text"
                  placeholder={t.contact.form.subjectPlaceholder}
                  value={fields.subject}
                  onChange={handleChange}
                />

                <FormField
                  id="contact-message"
                  label={t.contact.form.messageLabel}
                  name="message"
                  type="textarea"
                  placeholder={t.contact.form.messagePlaceholder}
                  value={fields.message}
                  onChange={handleChange}
                  rows={4}
                />

                {isSuccess && (
                  <div className={`${styles.statusMsg} ${styles.success}`} role="status">
                    {t.contact.form.success}
                  </div>
                )}

                {isError && (
                  <div className={`${styles.statusMsg} ${styles.error}`} role="alert">
                    {errorMsg}
                  </div>
                )}

                <button className="btn-primary" disabled={isSending} type="submit">
                  {isSending ? t.contact.form.sending : t.contact.form.submit}
                </button>
              </form>
            </RetroWindow>
          </div>
        </div>
      </div>
    </section>
  )
}

function FormField({ id, label, name, type, placeholder, value, onChange, rows }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows || 4}
          className={styles.fieldInput}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={styles.fieldInput}
        />
      )}
    </div>
  )
}
