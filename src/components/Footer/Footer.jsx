import { PERSONAL } from '../../data/portfolioData'
import { useLanguage } from '../../i18n/LanguageContext'
import { formatYear } from '../../i18n/formatDate'
import styles from './Footer.module.css'

export default function Footer() {
  const { t, language } = useLanguage()
  const year = formatYear(new Date().getFullYear(), language)

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const footerLinks = [
    { label: t.contact.githubLabel, href: PERSONAL.github, external: true },
    { label: t.contact.linkedinLabel, href: PERSONAL.linkedin, external: true },
    { label: t.contact.emailLabel, href: `mailto:${PERSONAL.email}` },
  ]

  return (
    <footer className={styles.footer}>
      <div className="container">
        <hr className="double-rule" />

        <div className={styles.inner}>
          <div className={styles.colophon}>
            <span>{t.strip.colophon}</span>
            <span className={styles.copy}>
              © {year} {PERSONAL.fullName}
            </span>
          </div>

          <div className={styles.right}>
            <div className={styles.links}>
              {footerLinks.map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  className="doc-link"
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                >
                  {label}
                </a>
              ))}
            </div>

            <button
              type="button"
              className={styles.backTop}
              onClick={scrollTop}
              aria-label={t.footer.backToTop}
            >
              ↑ {t.footer.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
