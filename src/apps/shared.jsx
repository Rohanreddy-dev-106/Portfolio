import { useEffect } from 'react'
import XpIcon from '../os/icons/XpIcon'
import { useWindows } from '../os/WindowManager'

export function useWindowTitle(windowId, title) {
  const { setWindowTitle } = useWindows()
  useEffect(() => {
    setWindowTitle(windowId, title)
  }, [windowId, title, setWindowTitle])
}

export function ToolbarButton({ icon, label, onClick, disabled, pressed, title }) {
  return (
    <button
      type="button"
      className="xp-tool-btn"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      title={title ?? label}
    >
      {icon && <XpIcon name={icon} size={20} />}
      {label && <span>{label}</span>}
    </button>
  )
}

export function EmptyState({ icon = 'folderOpen', title, children }) {
  return (
    <div className="app-empty">
      <XpIcon name={icon} size={54} />
      <p className="app-empty-title">{title}</p>
      {children && <div className="app-empty-body">{children}</div>}
    </div>
  )
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const field = document.createElement('textarea')
      field.value = text
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.focus()
      field.select()
      document.execCommand('copy')
      field.remove()
      return true
    } catch {
      return false
    }
  }
}

export function ExternalLink({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  )
}

export function useAppOpener() {
  const { openApp } = useWindows()
  return openApp
}
