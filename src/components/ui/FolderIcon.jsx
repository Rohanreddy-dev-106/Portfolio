import styles from './FolderIcon.module.css'

export default function FolderIcon({ open = false, className = '' }) {
  return (
    <span
      className={`${styles.folderIcon} ${open ? styles.open : ''} ${className}`}
      aria-hidden="true"
    >
      <span className={styles.folderBack} />
      <span className={styles.folderSheet} />
      <span className={styles.folderFront} />
    </span>
  )
}
