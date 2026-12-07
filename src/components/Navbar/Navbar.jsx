import { useState, useEffect } from 'react'
import { PERSONAL, SECTION_IDS } from '../../data/portfolioData'
import { useLanguage } from '../../i18n/LanguageContext'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(SECTION_IDS, 90)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a
          href="#hero"
          className={styles.logo}
          onClick={(e) => handleNavClick(e, 'hero')}
        >
          <span className={styles.logoMark} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          {PERSONAL.name}
        </a>

        <nav className={styles.links} aria-label={t.nav.primaryLabel}>
          {t.nav.links.map(({ id, label }) => {
            const isActive = activeId === id
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`${styles.link} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, id)}
              >
                {label}
              </a>
            )
          })}
        </nav>

        <div className={styles.controls}>
          <div className={styles.langSwitcher} role="group" aria-label={t.nav.languageLabel}>
            <button
              type="button"
              className={`${styles.langBtn} ${language === 'en' ? styles.langActive : ''}`}
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <span className={styles.langDivider} aria-hidden="true">|</span>
            <button
              type="button"
              className={`${styles.langBtn} ${language === 'fr' ? styles.langActive : ''}`}
              onClick={() => setLanguage('fr')}
              aria-pressed={language === 'fr'}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t.nav.menuLabel}
            aria-expanded={menuOpen}
          >
            {menuOpen ? t.nav.menuClose : t.nav.menuOpen}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className={styles.mobileMenu} aria-label={t.nav.mobileLabel}>
          {t.nav.links.map(({ id, label }) => {
            const isActive = activeId === id
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`${styles.mobileLink} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, id)}
              >
                {label}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
