/* ─── Windows XP–style inline SVG icons (shared chrome) ─────────── */

export function NotepadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="6.5" y="5" width="13" height="15.5" rx="1.6" fill="#3a6fd0" />
      <rect x="4" y="3" width="13" height="15.5" rx="1.6" fill="#ffffff" stroke="#6b8fc4" />
      <path
        d="M7 8.2h7M7 11.2h7M7 14.2h7M7 17.2h4.5"
        stroke="#7ba3dd"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="6.8" cy="3.2" r="1.25" fill="#2f5fb8" />
      <circle cx="10.8" cy="3.2" r="1.25" fill="#2f5fb8" />
      <circle cx="14.8" cy="3.2" r="1.25" fill="#2f5fb8" />
    </svg>
  )
}

export function BrowserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.6" fill="#2f6fd0" stroke="#1d4f9e" strokeWidth="0.8" />
      <path d="M6.2 10.2c2.4-1.6 7.6-1.5 11.4.2-1 1.9-3 3-5.6 3-2.4 0-4.6-1.2-5.8-3.2z" fill="#ffffff" opacity="0.92" />
      <ellipse cx="12" cy="12.4" rx="10.2" ry="3.6" fill="none" stroke="#e8a33d" strokeWidth="1.7" transform="rotate(-18 12 12.4)" />
    </svg>
  )
}

export function FilePageIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 34 42" aria-hidden="true" focusable="false">
      <path
        d="M6 9h22M6 15h22M6 21h22M6 27h15"
        stroke="#a9c2e8"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="8" y="3.5" width="11.5" height="13.5" rx="1.6" fill="#c3d5f2" stroke="#6b8fc4" />
      <rect x="4.5" y="7" width="11.5" height="13.5" rx="1.6" fill="#ffffff" stroke="#6b8fc4" />
      <path d="M13.6 7 L16 9.4 L13.6 9.4 Z" fill="#dbe7fa" stroke="#6b8fc4" strokeWidth="0.7" />
      <path
        d="M7.5 12.4h6M7.5 15.4h6M7.5 18.4h4"
        stroke="#7ba3dd"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function PrintIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="7" y="2.8" width="10" height="6.5" rx="0.8" fill="#ffffff" stroke="#7a7563" />
      <path d="M9.2 5h5.6M9.2 7h5.6" stroke="#9a9584" strokeWidth="1.1" strokeLinecap="round" />
      <rect x="3.8" y="8" width="16.4" height="7" rx="1.6" fill="#d9d2bd" stroke="#7a7563" />
      <circle cx="17.2" cy="11.2" r="1" fill="#3a7bd5" stroke="#ffffff" strokeWidth="0.4" />
      <rect x="7" y="13.8" width="10" height="7.2" rx="0.8" fill="#ffffff" stroke="#7a7563" />
      <path d="M9.2 16.2h5.6M9.2 18.4h5.6" stroke="#9a9584" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

export function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.5" fill="#3a7bd5" stroke="#2a5da8" />
      <circle cx="12" cy="7.6" r="1.5" fill="#ffffff" />
      <rect x="10.9" y="10.2" width="2.2" height="5.6" rx="1.1" fill="#ffffff" />
    </svg>
  )
}

export function MinimizeIcon() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <rect x="1" y="7.4" width="8" height="2" fill="#ffffff" />
    </svg>
  )
}

export function MaximizeIcon() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <rect x="1.4" y="1.4" width="7.2" height="7.2" fill="none" stroke="#ffffff" strokeWidth="1.5" />
      <rect x="1.4" y="1.4" width="7.2" height="1.9" fill="#ffffff" />
    </svg>
  )
}

export function RestoreIcon() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <rect x="3.4" y="1.2" width="5.4" height="5.4" fill="none" stroke="#ffffff" strokeWidth="1.3" />
      <rect x="3.4" y="1.2" width="5.4" height="1.7" fill="#ffffff" />
      <rect x="1.2" y="3.4" width="5.4" height="5.4" fill="none" stroke="#ffffff" strokeWidth="1.3" />
      <rect x="1.2" y="3.4" width="5.4" height="1.7" fill="#ffffff" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
      <path
        d="M2 2 L8 8 M8 2 L2 8"
        stroke="#ffffff"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

/* ─── Internet Explorer toolbar icons ───────────────────────────── */

export function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9.5" fill="#3aa655" stroke="#22703a" strokeWidth="1" />
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.6" strokeDasharray="47 13" strokeDashoffset="26" transform="rotate(-70 12 12)" />
      <path d="M15.5 5.5 L8.5 12 L15.5 18.5" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ForwardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9.5" fill="#9db8d2" stroke="#6e8cae" strokeWidth="1" />
      <path d="M8.5 5.5 L15.5 12 L8.5 18.5" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="6" y="6" width="12" height="12" rx="2" fill="#c63a22" stroke="#8f2413" />
      <path d="M9 9 L15 15 M15 9 L9 15" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" fill="none" stroke="#2f7d32" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20.8 3.4v4.4h-4.4" fill="none" stroke="#2f7d32" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.6" fill="#2f7d32" />
    </svg>
  )
}

export function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 11.5 L12 4.5 L20 11.5" fill="none" stroke="#8a6d2f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 10v9h11v-9" fill="#f3e5bb" stroke="#8a6d2f" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="10.4" y="14" width="3.2" height="5" fill="#8a6d2f" />
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="10.5" cy="10.5" r="6" fill="#dcebfb" stroke="#3a5f8a" strokeWidth="2" />
      <path d="M15 15 L20.5 20.5" stroke="#3a5f8a" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

export function StarIcon({ filled = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 3.2 L14.7 9 L21 9.8 L16.4 14.1 L17.6 20.3 L12 17.2 L6.4 20.3 L7.6 14.1 L3 9.8 L9.3 9 Z"
        fill={filled ? '#f2b705' : '#d9d2bd'}
        stroke="#8a6d2f"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HistoryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4.5 5.5v4.4h4.4" fill="none" stroke="#3a5f8a" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10a8 8 0 1 1-0.6 4" fill="none" stroke="#3a5f8a" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M12 8v4.2l3 1.8" fill="none" stroke="#3a5f8a" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="6" width="17" height="12" rx="1.6" fill="#fdfdf8" stroke="#6b8fc4" strokeWidth="1.5" />
      <path d="M4.5 7.2 L12 12.6 L19.5 7.2" fill="none" stroke="#6b8fc4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" fill="#dcebfb" stroke="#3a5f8a" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="#3a5f8a" strokeWidth="1.3" />
      <path d="M3.2 12h17.6M4.8 7.2h14.4M4.8 16.8h14.4" stroke="#3a5f8a" strokeWidth="1.3" fill="none" />
    </svg>
  )
}

export function GoArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9.5" fill="#3aa655" stroke="#22703a" strokeWidth="1" />
      <path d="M8.5 5.5 L15.5 12 L8.5 18.5" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
