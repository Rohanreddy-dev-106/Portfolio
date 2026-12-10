import { useRef } from 'react'
import XpIcon from './icons/XpIcon'
import { playSound } from './audio'

const ICON_WIDTH = 86
const ICON_HEIGHT = 88

export default function DesktopIcon({
  appId,
  icon,
  label,
  x,
  y,
  selected,
  autoArrange,
  bounds,
  onSelect,
  onOpen,
  onContextMenu,
  onMove,
}) {
  const dragRef = useRef(null)
  const movedRef = useRef(false)

  const onPointerDown = (event) => {
    if (event.button !== 0) return
    onSelect(appId)
    if (autoArrange) return
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: x,
      originY: y,
      pointerId: event.pointerId,
      moved: false,
    }
    movedRef.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
    event.stopPropagation()
  }

  const onPointerMove = (event) => {
    const drag = dragRef.current
    if (!drag) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return
    drag.moved = true
    movedRef.current = true
    const nextX = Math.min(Math.max(0, drag.originX + dx), bounds.width - ICON_WIDTH)
    const nextY = Math.min(Math.max(0, drag.originY + dy), bounds.height - ICON_HEIGHT)
    onMove(appId, nextX, nextY)
  }

  const endDrag = (event) => {
    const drag = dragRef.current
    dragRef.current = null
    if (drag) {
      event.currentTarget.releasePointerCapture?.(drag.pointerId)
    }
  }

  const handleClick = () => {
    if (movedRef.current) {
      movedRef.current = false
      return
    }
    onSelect(appId)
  }

  const handlePointerUp = (event) => {
    const wasDrag = dragRef.current?.moved
    endDrag(event)
    if (event.pointerType === 'touch' && !wasDrag) {
      if (selected) onOpen(appId)
      else onSelect(appId)
    }
  }

  const handleDoubleClick = () => {
    if (movedRef.current) return
    playSound('open')
    onOpen(appId)
  }

  return (
    <button
      type="button"
      className={`desktop-icon ${selected ? 'is-selected' : ''}`}
      style={{ left: x, top: y }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          event.preventDefault()
          onOpen(appId)
        }
      }}
      onContextMenu={(event) => {
        event.preventDefault()
        event.stopPropagation()
        onSelect(appId)
        onContextMenu(event, appId)
      }}
      aria-label={label}
      title={label}
      data-app={appId}
    >
      <span className="desktop-icon-img">
        <XpIcon name={icon} size={34} />
      </span>
      <span className="desktop-icon-label">{label}</span>
    </button>
  )
}
