import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import XpIcon from './icons/XpIcon'
import { playSound } from './audio'

/**
 * items: array of { label, icon, shortcut, disabled, checked, onClick } or { separator: true }
 */
export default function ContextMenu({ x, y, items, onClose, label = 'Context menu' }) {
  const menuRef = useRef(null)
  const [position, setPosition] = useState({ left: x, top: y })

  useLayoutEffect(() => {
    const node = menuRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const left = Math.max(2, Math.min(x, window.innerWidth - rect.width - 2))
    const top = Math.max(2, Math.min(y, window.innerHeight - rect.height - 2))
    setPosition({ left, top })
  }, [x, y])

  useEffect(() => {
    const node = menuRef.current
    const enabled = node?.querySelector('[role="menuitem"]:not(:disabled)')
    enabled?.focus()

    const onPointerDown = (event) => {
      if (node?.contains(event.target)) return
      onClose()
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }
    const onBlur = () => onClose()

    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('blur', onBlur)
    window.addEventListener('resize', onClose)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('resize', onClose)
    }
  }, [onClose])

  const onMenuKeyDown = (event) => {
    const node = menuRef.current
    if (!node) return
    const buttons = [...node.querySelectorAll('[role="menuitem"]:not(:disabled)')]
    const index = buttons.indexOf(document.activeElement)
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      buttons[(index + 1) % buttons.length]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      buttons[(index - 1 + buttons.length) % buttons.length]?.focus()
    } else if (event.key === 'Home') {
      event.preventDefault()
      buttons[0]?.focus()
    } else if (event.key === 'End') {
      event.preventDefault()
      buttons[buttons.length - 1]?.focus()
    } else if (event.key === 'Tab') {
      onClose()
    }
  }

  return (
    <div
      ref={menuRef}
      className="xp-context-menu"
      style={{ left: position.left, top: position.top }}
      role="menu"
      aria-label={label}
      onKeyDown={onMenuKeyDown}
      onContextMenu={(event) => event.preventDefault()}
    >
      {items.map((item, index) =>
        item.separator ? (
          <div key={`sep-${index}`} className="xp-context-sep" role="separator" />
        ) : (
          <button
            key={`${item.label}-${index}`}
            type="button"
            role="menuitem"
            className="xp-context-item"
            disabled={item.disabled}
            onClick={() => {
              if (item.disabled) return
              playSound('menu')
              item.onClick?.()
              onClose()
            }}
          >
            {item.checked !== undefined && (
              <span className="xp-menu-item-check" aria-hidden="true">
                {item.checked ? '✓' : ''}
              </span>
            )}
            {item.icon && <XpIcon name={item.icon} size={16} />}
            <span>{item.label}</span>
            {item.shortcut && <span className="xp-menu-shortcut">{item.shortcut}</span>}
          </button>
        )
      )}
    </div>
  )
}
