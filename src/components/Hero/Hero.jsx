import { PERSONAL } from '../../data/portfolioData'
import { useLanguage } from '../../i18n/LanguageContext'
import RetroWindow from '../ui/RetroWindow'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useLanguage()

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className={`${styles.hero} reveal`}>
      <div className="container">
        <div className={styles.headerStrip}>
          <span>{t.strip.header}</span>
        </div>

        <div className={styles.grid}>
          <div className={styles.textCol}>
            <h1 className={styles.name}>{t.hero.name}</h1>

            <p className={styles.headline}>{t.hero.headline}</p>

            <p className={styles.intro}>{t.hero.intro}</p>

            <div className={styles.actions}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollTo('contact')}
              >
                {t.hero.primaryCta}
              </button>

              <a
                href={PERSONAL.resumeUrl}
                download={PERSONAL.resumeFilename}
                className="btn-secondary"
              >
                {t.hero.resumeCta}
              </a>
            </div>

            <div className={styles.linksRow}>
              <a
                href="#projects"
                className="doc-link"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('projects')
                }}
              >
                {t.hero.projectsCta}
              </a>
              <span className={styles.sep} aria-hidden="true">/</span>
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="doc-link"
              >
                {t.hero.githubLabel}
              </a>
              <span className={styles.sep} aria-hidden="true">/</span>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="doc-link"
              >
                {t.hero.linkedinLabel}
              </a>
            </div>
          </div>

          <figure className={styles.figureCol}>
            <RetroWindow
              title="PORTRAIT.BMP"
              meta={t.hero.meta}
              className={styles.frameWindow}
              bodyClassName={styles.frameBody}
              controls={false}
            >
              <div className={styles.frame}>
                <img
                  src={PERSONAL.photoUrl}
                  alt={t.hero.photoAlt}
                  className={styles.portrait}
                  loading="eager"
                />
                <span className={styles.scan} aria-hidden="true" />
              </div>
            </RetroWindow>
            <figcaption className={styles.caption}>
              {t.hero.figureCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
