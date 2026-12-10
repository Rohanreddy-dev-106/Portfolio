import { useEffect, useRef, useState } from 'react'
import { playSound } from './audio'

/**
 * menus: [{ label, items: [{ label, onClick, disabled, checked, shortcut } | { separator: true }] }]
 */
export default function MenuBar({ menus, className = '', ariaLabel }) {
  const [openIndex, setOpenIndex] = useState(null)
  const barRef = useRef(null)

  useEffect(() => {
    if (openIndex === null) return undefined
    const onPointerDown = (event) => {
      if (barRef.current?.contains(event.target)) return
      setOpenIndex(null)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenIndex(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openIndex])

  const activate = (item) => {
    if (item.disabled) return
    playSound('menu')
    item.onClick?.()
    setOpenIndex(null)
  }

  return (
    <div className={`xp-menubar ${className}`} ref={barRef} role="menubar" aria-label={ariaLabel}>
      {menus.map((menu, index) => (
        <div className="xp-menu" key={`${menu.label}-${index}`}>
          <button
            type="button"
            className="xp-menu-btn"
            role="menuitem"
            aria-haspopup="menu"
            aria-expanded={openIndex === index}
            onClick={() => setOpenIndex((current) => (current === index ? null : index))}
            onMouseEnter={() => {
              if (openIndex !== null) setOpenIndex(index)
            }}
          >
            {menu.label}
          </button>
          {openIndex === index && (
            <div className="xp-menu-popup" role="menu" aria-label={menu.label}>
              {menu.items.map((item, itemIndex) =>
                item.separator ? (
                  <div className="xp-menu-sep" key={`sep-${itemIndex}`} role="separator" />
                ) : (
                  <button
                    key={`${item.label}-${itemIndex}`}
                    type="button"
                    role="menuitem"
                    className="xp-menu-item"
                    disabled={item.disabled}
                    onClick={() => activate(item)}
                  >
                    {item.checked !== undefined && (
                      <span className="xp-menu-item-check" aria-hidden="true">
                        {item.checked ? '✓' : ''}
                      </span>
                    )}
                    <span>{item.label}</span>
                    {item.shortcut && <span className="xp-menu-shortcut">{item.shortcut}</span>}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
