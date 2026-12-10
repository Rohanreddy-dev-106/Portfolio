import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import XpIcon from './icons/XpIcon'
import { playSound } from './audio'

const DialogContext = createContext(null)

function Dialog({ dialog, onResolve }) {
  const titleId = useId()
  const buttonsRef = useRef([])
  const resolvedRef = useRef(false)
  const defaultIndex = Math.max(0, dialog.buttons.findIndex((button) => button.default))
  const [focused, setFocused] = useState(defaultIndex)

  const resolve = useCallback(
    (value) => {
      if (resolvedRef.current) return
      resolvedRef.current = true
      onResolve(value)
      dialog.onClose?.(value)
    },
    [dialog, onResolve]
  )

  useEffect(() => {
    playSound(dialog.icon === 'error' ? 'error' : 'notify')
    buttonsRef.current[defaultIndex]?.focus()
  }, [defaultIndex, dialog.icon])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        const cancel = dialog.buttons.find((button) => button.cancel) ?? dialog.buttons[dialog.buttons.length - 1]
        resolve(cancel?.value)
      } else if (event.key === 'Enter' && !event.target.closest('button')) {
        event.preventDefault()
        resolve(dialog.buttons[defaultIndex]?.value)
      } else if (event.key === 'Tab') {
        event.preventDefault()
        setFocused((current) => {
          const next = event.shiftKey
            ? (current - 1 + dialog.buttons.length) % dialog.buttons.length
            : (current + 1) % dialog.buttons.length
          buttonsRef.current[next]?.focus()
          return next
        })
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [dialog, defaultIndex, resolve])

  return createPortal(
    <div className="xp-dialog-overlay">
      <div
        className="xp-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={`${titleId}-message`}
      >
        <div className="xp-dialog-titlebar">
          <span id={titleId}>{dialog.title}</span>
          {dialog.closable !== false && (
            <button
              type="button"
              className="xp-dialog-close"
              onClick={() =>
                resolve(
                  (dialog.buttons.find((button) => button.cancel) ?? dialog.buttons[dialog.buttons.length - 1])
                    ?.value
                )
              }
              aria-label={dialog.closeLabel ?? 'Close'}
            >
              ×
            </button>
          )}
        </div>
        <div className="xp-dialog-body">
          {dialog.icon && (
            <span className="xp-dialog-icon">
              <XpIcon name={dialog.icon} size={34} />
            </span>
          )}
          <div className="xp-dialog-message" id={`${titleId}-message`}>
            {dialog.message}
          </div>
        </div>
        <div className="xp-dialog-buttons">
          {dialog.buttons.map((button, index) => (
            <button
              key={`${button.label}-${index}`}
              ref={(node) => {
                buttonsRef.current[index] = node
              }}
              type="button"
              className={`xp-btn ${index === defaultIndex ? 'xp-btn-default' : ''}`}
              onClick={() => resolve(button.value)}
              onFocus={() => setFocused(index)}
              aria-label={button.label}
            >
              {button.label}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  )
}

export function DialogProvider({ children }) {
  const [dialog, setDialog] = useState(null)
  const resolveRef = useRef(null)

  const showDialog = useCallback((options) => {
    return new Promise((resolve) => {
      resolveRef.current = resolve
      setDialog({
        title: options.title ?? '',
        message: options.message ?? '',
        icon: options.icon ?? 'info',
        buttons: options.buttons ?? [{ label: 'OK', value: true, default: true }],
        closable: options.closable,
        closeLabel: options.closeLabel,
        onClose: options.onClose,
      })
    })
  }, [])

  const resolveDialog = useCallback((value) => {
    setDialog(null)
    resolveRef.current?.(value)
    resolveRef.current = null
  }, [])

  const confirm = useCallback(
    (options) => {
      return showDialog({
        ...options,
        icon: options.icon ?? 'warning',
        buttons: [
          { label: options.cancelLabel ?? 'Cancel', value: false, cancel: true },
          { label: options.confirmLabel ?? 'OK', value: true, default: true },
        ],
      })
    },
    [showDialog]
  )

  const value = useMemo(() => ({ showDialog, confirm }), [showDialog, confirm])

  return (
    <DialogContext.Provider value={value}>
      {children}
      {dialog && <Dialog dialog={dialog} onResolve={resolveDialog} />}
    </DialogContext.Provider>
  )
}

export function useDialogs() {
  const context = useContext(DialogContext)
  if (!context) throw new Error('useDialogs must be used inside DialogProvider')
  return context
}
