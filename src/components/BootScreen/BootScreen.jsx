import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import FolderIcon from '../ui/FolderIcon'
import styles from './BootScreen.module.css'

const BOOT_MS = 1050
const WELCOME_MS = 1250
const EXIT_MS = 420
const REDUCED_MS = 450

export default function BootScreen({ onDone }) {
  const { t } = useLanguage()
  const [stage, setStage] = useState('boot')
  const [leaving, setLeaving] = useState(false)
  const finishedRef = useRef(false)

  const finish = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    setLeaving(true)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timers = []

    if (reduced) {
      timers.push(window.setTimeout(finish, REDUCED_MS))
    } else {
      timers.push(window.setTimeout(() => setStage('welcome'), BOOT_MS))
      timers.push(window.setTimeout(finish, BOOT_MS + WELCOME_MS))
    }

    const onKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Escape') {
        event.preventDefault()
        finish()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [finish])

  useEffect(() => {
    if (!leaving) return undefined
    const id = window.setTimeout(() => onDone?.(), EXIT_MS)
    return () => window.clearTimeout(id)
  }, [leaving, onDone])

  const welcomed = stage === 'welcome'

  return (
    <div
      className={`${styles.screen} ${leaving ? styles.leaving : ''}`}
      role="status"
      aria-live="polite"
      aria-label={t.boot.screenLabel}
      onPointerDown={finish}
    >
      <div className={`window ${styles.bootWindow}`}>
        <div className="windowBar">
          <span className="windowTitle">{t.boot.windowTitle}</span>
          <span className="windowBarRight">
            <span className="windowBarMeta">{t.boot.windowMeta}</span>
            <span className="windowControls" aria-hidden="true">
              <span className="windowCtrl">–</span>
              <span className="windowCtrl">□</span>
              <span className="windowCtrl windowCtrlClose">×</span>
            </span>
          </span>
        </div>

        <div className={styles.bootBody}>
          <div className={styles.identity}>
            <div className={styles.folderFrame} aria-hidden="true">
              <div className={styles.folderScale}>
                <FolderIcon open={welcomed} />
              </div>
            </div>

            <div className={styles.copy}>
              {welcomed ? (
                <div className={styles.welcomeCopy}>
                  <span className={styles.welcome}>{t.boot.welcome}</span>
                  <span className={styles.welcomeSub}>{t.boot.welcomeSub}</span>
                </div>
              ) : (
                <div className={styles.bootCopy}>
                  <span className={styles.brand}>{t.hero.name}</span>
                  <span className={styles.edition}>{t.boot.edition}</span>
                </div>
              )}
            </div>
          </div>

          <div className={styles.loaderBlock}>
            <div className={styles.loaderTrack} aria-hidden="true">
              <div className={styles.chunks}>
                <i />
                <i />
                <i />
              </div>
            </div>
            <p className={styles.status}>
              {welcomed ? t.boot.loading : t.boot.starting}
            </p>
            <p className={styles.skip}>{t.boot.skip}</p>
          </div>
        </div>

        <div className={styles.statusStrip}>
          <span>{t.boot.statusPath}</span>
          <span>{t.boot.statusRight}</span>
        </div>
      </div>
    </div>
  )
}
