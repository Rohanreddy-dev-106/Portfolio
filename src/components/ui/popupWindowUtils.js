/* Shared helpers for the modal popup windows (IE browser, notepads). */

/**
 * Clamp a dragged window's top-left corner so it always stays reachable:
 * the title bar can never go above/fully below the viewport, and at least
 * 160px of the window stays on screen on the left — while the right edge
 * (where the minimize/maximize/close buttons live) stays on screen too.
 */
export function clampWindowPosition(left, top, width) {
  const KEEP_VISIBLE = 160
  const TITLE_BAR_HEIGHT = 44
  const viewWidth = window.innerWidth
  const viewHeight = window.innerHeight

  const minLeft = -(width - KEEP_VISIBLE)
  const maxLeft = Math.max(minLeft, viewWidth - width - 8)
  const clampedLeft = Math.min(Math.max(left, minLeft), maxLeft)
  const clampedTop = Math.min(
    Math.max(top, 0),
    Math.max(0, viewHeight - TITLE_BAR_HEIGHT),
  )
  return { left: clampedLeft, top: clampedTop }
}

/** Delta needed to bring an off-screen rect (after a viewport resize) back in view. */
export function clampRectDelta(rect) {
  const clamped = clampWindowPosition(rect.left, rect.top, rect.width)
  return { dx: clamped.left - rect.left, dy: clamped.top - rect.top }
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function focusableElements(containers) {
  const elements = []
  for (const container of containers) {
    if (container) elements.push(...container.querySelectorAll(FOCUSABLE_SELECTOR))
  }
  return elements.filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0)
}

/** Keep Tab / Shift+Tab cycling inside the modal instead of escaping behind it. */
export function trapTab(event, containers) {
  const elements = focusableElements(containers)
  if (elements.length === 0) return
  const first = elements[0]
  const last = elements[elements.length - 1]
  const active = document.activeElement
  if (event.shiftKey) {
    if (active === first || !elements.includes(active)) {
      event.preventDefault()
      last.focus()
    }
  } else if (active === last || !elements.includes(active)) {
    event.preventDefault()
    first.focus()
  }
}
