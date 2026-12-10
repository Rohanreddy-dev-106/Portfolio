/*
 * Original Windows-XP-inspired icon set, drawn as inline SVG.
 * Shared gradients live in <XpIconDefs /> (rendered once at the app root).
 */

export function XpIconDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: 'absolute', overflow: 'hidden' }}
    >
      <defs>
        <linearGradient id="xpg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ed8ff" />
          <stop offset="1" stopColor="#1d5bcc" />
        </linearGradient>
        <linearGradient id="xpg-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fb8ff" />
          <stop offset="0.5" stopColor="#1f62cf" />
          <stop offset="1" stopColor="#071b56" />
        </linearGradient>
        <linearGradient id="xpg-folder" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe88a" />
          <stop offset="1" stopColor="#eda61c" />
        </linearGradient>
        <linearGradient id="xpg-folder-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe272" />
          <stop offset="0.55" stopColor="#f8c33c" />
          <stop offset="1" stopColor="#e39a0e" />
        </linearGradient>
        <linearGradient id="xpg-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8f07a" />
          <stop offset="1" stopColor="#2e7d1e" />
        </linearGradient>
        <linearGradient id="xpg-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffac9a" />
          <stop offset="1" stopColor="#c22c1a" />
        </linearGradient>
        <linearGradient id="xpg-yellow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6a8" />
          <stop offset="1" stopColor="#e8ae0f" />
        </linearGradient>
        <linearGradient id="xpg-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd0ff" />
          <stop offset="1" stopColor="#1b52c4" />
        </linearGradient>
        <linearGradient id="xpg-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#dedbd0" />
          <stop offset="1" stopColor="#a5a297" />
        </linearGradient>
        <linearGradient id="xpg-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dee8" />
        </linearGradient>
        <linearGradient id="xpg-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8f4ff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#4c9bd8" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="xpg-brown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0b173" />
          <stop offset="1" stopColor="#7c4d1b" />
        </linearGradient>
        <linearGradient id="xpg-grey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f4f4" />
          <stop offset="1" stopColor="#8f8f8f" />
        </linearGradient>
        <linearGradient id="xpg-flag-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a80" />
          <stop offset="1" stopColor="#d12f16" />
        </linearGradient>
        <linearGradient id="xpg-flag-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b9f381" />
          <stop offset="1" stopColor="#3a8c22" />
        </linearGradient>
        <linearGradient id="xpg-flag-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#1a55cc" />
        </linearGradient>
        <linearGradient id="xpg-flag-yellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3a3" />
          <stop offset="1" stopColor="#e8a90b" />
        </linearGradient>
      </defs>
    </svg>
  )
}

const FOLDER_BACK = (
  <>
    <path
      d="M2.5 9.2c0-1.2 1-2.2 2.2-2.2h7.1L14.6 10h12.7c1.2 0 2.2 1 2.2 2.2V25c0 1.2-1 2.2-2.2 2.2H4.7c-1.2 0-2.2-1-2.2-2.2V9.2Z"
      fill="url(#xpg-folder)"
      stroke="#9c6403"
      strokeWidth="0.9"
    />
    <path d="M3 13.5h25.5" stroke="#fff2b8" strokeWidth="0.8" opacity="0.7" />
  </>
)

const FOLDER_FRONT = (
  <path
    d="M2.5 13.2h26.4v11.3c0 1.4-1.1 2.5-2.5 2.5H5c-1.4 0-2.5-1.1-2.5-2.5V13.2Z"
    fill="url(#xpg-folder-front)"
    stroke="#9c6403"
    strokeWidth="0.9"
  />
)

const ICONS = {
  folder: (
    <>
      {FOLDER_BACK}
      {FOLDER_FRONT}
    </>
  ),

  folderOpen: (
    <>
      <path
        d="M2.5 9.2c0-1.2 1-2.2 2.2-2.2h7.1L14.6 10h11.2c1.2 0 2.2 1 2.2 2.2v5.3H2.5V9.2Z"
        fill="url(#xpg-folder)"
        stroke="#9c6403"
        strokeWidth="0.9"
      />
      <path
        d="M5.5 12.5h24.2c1.3 0 2.2 1.1 1.9 2.3l-2.9 10.4c-.3 1-1.2 1.7-2.2 1.7H3.8c-1.3 0-2.2-1.1-1.9-2.3l2.3-10.5c.2-.9 1.1-1.6 2.1-1.6h-.8Z"
        fill="url(#xpg-folder-front)"
        stroke="#9c6403"
        strokeWidth="0.9"
      />
      <path d="M7.5 14.5h20" stroke="#fff2b8" strokeWidth="0.8" opacity="0.7" />
    </>
  ),

  computer: (
    <>
      <rect x="1.8" y="5.5" width="20" height="15.5" rx="1.6" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.9" />
      <rect x="3.8" y="7.5" width="16" height="10.8" rx="0.5" fill="url(#xpg-screen)" />
      <path d="M3.8 15.5c4-3.4 8-3.1 16-1.2v4h-16v-2.8Z" fill="#2c7d3a" opacity="0.85" />
      <path d="M3.8 17.4c3.4-2.1 7.6-2 12.2-0.9 1.4 0.3 2.7 0.7 3.8 1.2v0.6h-16v-0.9Z" fill="#7ec24d" opacity="0.8" />
      <path d="M10 21.2h4l0.8 2.6H9.2L10 21.2Z" fill="#b7b3a7" stroke="#6e6b63" strokeWidth="0.7" />
      <rect x="6.5" y="23.6" width="11" height="2.2" rx="1.1" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.7" />
      <rect x="22.8" y="8.5" width="7.4" height="17.2" rx="1.1" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.9" />
      <rect x="24.2" y="10.6" width="4.6" height="1.4" rx="0.3" fill="#8e8b82" />
      <rect x="24.2" y="13.2" width="4.6" height="1.4" rx="0.3" fill="#8e8b82" />
      <circle cx="26.5" cy="22.6" r="1.1" fill="#56b84c" stroke="#2d6b27" strokeWidth="0.4" />
      <rect x="24.2" y="18.6" width="4.6" height="0.9" rx="0.3" fill="#a5a197" />
    </>
  ),

  about: (
    <>
      <rect x="2.2" y="4.6" width="27.6" height="20.6" rx="2" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="1" />
      <rect x="4.4" y="6.8" width="23.2" height="15.8" rx="0.6" fill="url(#xpg-sky)" />
      <path d="M4.4 19.2c4.8-4.4 9.4-4.8 14.6-2.2 3 1.5 5.8 2 8.6 1.7v3.9H4.4v-3.4Z" fill="#3f8f3a" opacity="0.9" />
      <circle cx="16" cy="12.2" r="3.1" fill="#f0c9a0" stroke="#8c5a2d" strokeWidth="0.6" />
      <path d="M10.2 18.6c0.4-3 2.8-4.4 5.8-4.4s5.4 1.4 5.8 4.4" fill="#1f4c9c" stroke="#12306b" strokeWidth="0.6" />
      <path d="M11.4 10.2c0.6-2.1 2.1-3.4 4.6-3.4s4 1.3 4.6 3.4" fill="#2b2b2b" />
      <path d="M11.5 19.6h9" stroke="#d7ecff" strokeWidth="0.8" opacity="0.6" />
      <path d="M10.5 24.6h5l0.8 2.8h-6.6l0.8-2.8Z" fill="#b7b3a7" stroke="#6e6b63" strokeWidth="0.7" />
      <rect x="6.8" y="27" width="12.4" height="2.2" rx="1.1" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.7" />
    </>
  ),

  projects: (
    <>
      {FOLDER_BACK}
      <g transform="rotate(-6 16 17)">
        <rect x="8.6" y="7.4" width="15.4" height="17.4" rx="1" fill="url(#xpg-paper)" stroke="#7d8797" strokeWidth="0.8" />
        <rect x="10.4" y="9.4" width="11.8" height="1.3" fill="#4f7bc4" />
        <rect x="10.4" y="12" width="8.4" height="0.9" fill="#a7b4c8" />
        <path d="M10.4 20.4l2.6-3.4 2.2 2.4 2.6-4 3.2 5H10.4Z" fill="#64b45a" />
        <circle cx="19.2" cy="13.8" r="1.3" fill="#f2c540" />
      </g>
      {FOLDER_FRONT}
    </>
  ),

  skills: (
    <>
      <rect x="2.6" y="4.4" width="26.8" height="23.2" rx="1.6" fill="#ece9d8" stroke="#5c6f8c" strokeWidth="0.9" />
      <path d="M2.6 6c0-.9.7-1.6 1.6-1.6h24.4c.9 0 1.6.7 1.6 1.6v4H2.6V6Z" fill="url(#xpg-blue)" />
      <rect x="4.8" y="5.9" width="8" height="1.6" rx="0.8" fill="#d9ecff" opacity="0.85" />
      <g stroke="#8a8a7a" strokeWidth="0.8">
        <rect x="5.6" y="13" width="20.8" height="2.6" rx="1.3" fill="#cfd6df" />
        <rect x="5.6" y="18" width="20.8" height="2.6" rx="1.3" fill="#cfd6df" />
        <rect x="5.6" y="23" width="20.8" height="2.6" rx="1.3" fill="#cfd6df" />
      </g>
      <rect x="8.6" y="12.2" width="7.4" height="4.2" rx="1" fill="url(#xpg-blue)" stroke="#16418f" strokeWidth="0.5" />
      <rect x="16.4" y="17.2" width="4.4" height="4.2" rx="1" fill="url(#xpg-green)" stroke="#2c6a1e" strokeWidth="0.5" />
      <rect x="12.2" y="22.2" width="10.2" height="4.2" rx="1" fill="url(#xpg-yellow)" stroke="#9c7205" strokeWidth="0.5" />
    </>
  ),

  resume: (
    <>
      <rect x="6.2" y="2.8" width="19.6" height="26" rx="1.2" fill="url(#xpg-paper)" stroke="#78818f" strokeWidth="0.9" />
      <path d="M21 2.8l4.8 5h-4.8v-5Z" fill="#c8d2df" stroke="#78818f" strokeWidth="0.8" />
      <rect x="9" y="7.4" width="10.2" height="1.4" fill="#3e66a8" />
      <rect x="9" y="11" width="14" height="0.9" fill="#aab5c5" />
      <rect x="9" y="13.4" width="14" height="0.9" fill="#aab5c5" />
      <rect x="9" y="15.8" width="11.4" height="0.9" fill="#aab5c5" />
      <rect x="9" y="19.6" width="8" height="1.1" fill="#3e66a8" />
      <rect x="9" y="22" width="14" height="0.9" fill="#aab5c5" />
      <rect x="9" y="24.4" width="12.4" height="0.9" fill="#aab5c5" />
      <path d="M17.8 17.6h7.4v9.4h-7.4z" fill="#c22c1a" />
      <text x="21.5" y="24.1" textAnchor="middle" fontSize="5.4" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#fff">PDF</text>
    </>
  ),

  experience: (
    <>
      <path d="M11 6.6c0-1 .8-1.8 1.8-1.8h6.4c1 0 1.8.8 1.8 1.8V9h-2.4V7h-5.2v2H11V6.6Z" fill="#6b4418" />
      <rect x="2.8" y="8.6" width="26.4" height="18.6" rx="2.2" fill="url(#xpg-brown)" stroke="#5f3810" strokeWidth="1" />
      <rect x="2.8" y="8.6" width="26.4" height="5.2" rx="2.2" fill="#c48a45" opacity="0.85" />
      <path d="M2.8 17.4h26.4" stroke="#5f3810" strokeWidth="1.2" opacity="0.8" />
      <rect x="13.4" y="15.4" width="5.2" height="4.4" rx="0.8" fill="#f2cf74" stroke="#5f3810" strokeWidth="0.8" />
      <circle cx="16" cy="17.6" r="0.8" fill="#5f3810" />
    </>
  ),

  contact: (
    <>
      <rect x="2.6" y="7" width="26.8" height="18.6" rx="1.8" fill="url(#xpg-paper)" stroke="#4f6b93" strokeWidth="1" />
      <path d="M3.4 8.2L16 18.2 28.6 8.2" fill="none" stroke="#6b8fc4" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M3.2 24.8L12 16" fill="none" stroke="#b9c6d8" strokeWidth="0.8" />
      <path d="M28.8 24.8L20 16" fill="none" stroke="#b9c6d8" strokeWidth="0.8" />
      <circle cx="23.6" cy="11.6" r="4.2" fill="#f4b942" stroke="#a56d06" strokeWidth="0.7" />
      <text x="23.6" y="13.8" textAnchor="middle" fontSize="5.6" fontWeight="bold" fontFamily="Arial, sans-serif" fill="#fff">@</text>
    </>
  ),

  recycleEmpty: (
    <>
      <path d="M7.4 8.6h17.2l-2 19.2c-.1 1-1 1.8-2 1.8H11.4c-1 0-1.9-.8-2-1.8L7.4 8.6Z" fill="url(#xpg-glass)" stroke="#2e6d9e" strokeWidth="0.9" />
      <g stroke="#8fd0ef" strokeWidth="1" opacity="0.8">
        <path d="M11.4 11.4l0.8 14.4M16 11.4v14.6M20.6 11.4l-0.8 14.4" />
      </g>
      <path d="M6 7.2c0-.7.6-1.3 1.3-1.3h17.4c.7 0 1.3.6 1.3 1.3v1.2H6V7.2Z" fill="#7ec3e8" stroke="#2e6d9e" strokeWidth="0.8" />
      <path d="M12.2 5.9c0-.6.5-1.1 1.1-1.1h5.4c.6 0 1.1.5 1.1 1.1v1.3h-7.6V5.9Z" fill="#7ec3e8" stroke="#2e6d9e" strokeWidth="0.8" />
      <g fill="none" stroke="#3f9e3a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12.2 20.2l3.5-3.4 3 1.6" />
        <path d="M18.4 18.6l1 3.6-3.6.7" />
        <path d="M19.6 21.4l-3.2 3.2-3-1.4" />
        <path d="M13.6 23l-.9-3.5 3.5-.9" />
      </g>
    </>
  ),

  recycleFull: (
    <>
      <path d="M9.4 14.2l2.4-6.4c.4-1 1.4-1.7 2.5-1.7h4.2c1 0 2 .7 2.4 1.6l2.8 6.5" fill="#f4f2e6" stroke="#8d8a7c" strokeWidth="0.8" />
      <path d="M7.4 10.6h17.2l-2 17.2c-.1 1-1 1.8-2 1.8H11.4c-1 0-1.9-.8-2-1.8L7.4 10.6Z" fill="url(#xpg-glass)" stroke="#2e6d9e" strokeWidth="0.9" />
      <path d="M6 9.2c0-.7.6-1.3 1.3-1.3h17.4c.7 0 1.3.6 1.3 1.3v1.2H6V9.2Z" fill="#7ec3e8" stroke="#2e6d9e" strokeWidth="0.8" />
      <g fill="#fbfaf2" stroke="#a5a294" strokeWidth="0.7">
        <path d="M10.8 8.2l2.6-4.4 3.4 2.2-2.2 3.4-3.8-1.2Z" />
        <path d="M17.2 8.6l1.6-5 4 1.2-1.4 4.2-4.2-.4Z" />
        <path d="M13.8 6.4l3.8 1.2-1 2.8-3.8-1.2 1-2.8Z" />
      </g>
    </>
  ),

  ie: (
    <>
      <circle cx="16" cy="16" r="10.8" fill="url(#xpg-sky)" stroke="#144d9c" strokeWidth="1" />
      <path d="M6.6 13.4c4.2-2.6 14.4-2.2 19.6 0.6-1 2.8-4.4 4.4-9.8 4.4-5 0-8.4-1.8-9.8-5Z" fill="#eaf6ff" opacity="0.55" />
      <path d="M7.2 20.8c4.6 2.2 13.4 1.8 18.2-1.2" fill="none" stroke="#e8a33d" strokeWidth="2.4" strokeLinecap="round" transform="rotate(-14 16 20)" />
      <path d="M10.4 22.6c3.8 1.4 10.6 0.8 13.8-2.6" fill="none" stroke="#f5c46a" strokeWidth="1.2" strokeLinecap="round" transform="rotate(-14 16 21)" />
      <text x="15.4" y="22.4" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontWeight="bold" fontSize="15.6" fill="#ffffff" stroke="#1c56a8" strokeWidth="0.5">e</text>
    </>
  ),

  documents: (
    <>
      <path d="M2.5 9.2c0-1.2 1-2.2 2.2-2.2h7.1L14.6 10h11.2c1.2 0 2.2 1 2.2 2.2v5.3H2.5V9.2Z" fill="url(#xpg-folder)" stroke="#9c6403" strokeWidth="0.9" />
      <g>
        <rect x="6.6" y="11.6" width="11" height="14" rx="0.8" fill="#fff" stroke="#8a93a0" strokeWidth="0.7" transform="rotate(-5 12 18)" />
        <rect x="14.6" y="10.6" width="11" height="14" rx="0.8" fill="#fdfdfd" stroke="#8a93a0" strokeWidth="0.7" transform="rotate(4 20 17)" />
        <g transform="rotate(4 20 17)" stroke="#9fb0c6" strokeWidth="0.8">
          <path d="M16.6 13.6h7M16.6 15.8h7M16.6 18h5.4M16.6 20.2h6.2" />
        </g>
      </g>
      <path
        d="M5.5 13.5h24.2c1.3 0 2.2 1.1 1.9 2.3l-2.9 10.4c-.3 1-1.2 1.7-2.2 1.7H3.8c-1.3 0-2.2-1.1-1.9-2.3l2.3-10.5c.2-.9 1.1-1.6 2.1-1.6h-.8Z"
        fill="url(#xpg-folder-front)"
        stroke="#9c6403"
        strokeWidth="0.9"
      />
    </>
  ),

  pictures: (
    <>
      {FOLDER_BACK}
      <g>
        <rect x="8.6" y="8.4" width="16" height="12.4" rx="0.8" fill="#fdfcf4" stroke="#7b7461" strokeWidth="0.8" transform="rotate(-4 16 14)" />
        <rect x="10.2" y="10" width="12.8" height="8.6" fill="#8ec8ee" transform="rotate(-4 16 14)" />
        <circle cx="13.6" cy="12.2" r="1.5" fill="#f4d24a" />
        <path d="M10.4 18.2l4-4 2.8 2.4 3.4-3.4 2 4.6" fill="#4f9a3f" transform="rotate(-4 16 14)" />
      </g>
      {FOLDER_FRONT}
    </>
  ),

  image: (
    <>
      <rect x="2.8" y="4.8" width="26.4" height="21" rx="1.2" fill="#fdfcf4" stroke="#7b7461" strokeWidth="1" />
      <rect x="4.8" y="6.8" width="22.4" height="15" fill="#8ec8ee" />
      <circle cx="10.6" cy="11.4" r="2.4" fill="#f4d24a" />
      <path d="M4.8 20l6.6-7 4.6 4.2 5.4-5.4 6 7.2v3H4.8v-2Z" fill="#4f9a3f" />
      <path d="M8 23.6h16" stroke="#b9b3a1" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),

  settings: (
    <>
      <rect x="2.2" y="4.6" width="27.6" height="19.4" rx="2" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="1" />
      <rect x="4.4" y="6.8" width="23.2" height="14.4" rx="0.6" fill="url(#xpg-screen)" />
      <path d="M4.4 17.6c4.8-3.4 9.4-3.8 14.6-1.2 3 1.5 5.8 2 8.6 1.7v3.1H4.4v-3.6Z" fill="#2f7d3a" opacity="0.85" />
      <g transform="translate(17.6 13.4)">
        <circle r="5.2" fill="#e6e6e6" stroke="#6e6b63" strokeWidth="0.8" />
        <circle r="1.9" fill="#8b8b8b" />
        <g fill="#c9c9c9" stroke="#6e6b63" strokeWidth="0.5">
          <rect x="-1" y="-6.2" width="2" height="2.4" />
          <rect x="-1" y="3.8" width="2" height="2.4" />
          <rect x="-6.2" y="-1" width="2.4" height="2" />
          <rect x="3.8" y="-1" width="2.4" height="2" />
          <rect x="-4.8" y="-4.8" width="2.2" height="2.2" transform="rotate(45 0 0)" />
          <rect x="2.6" y="2.6" width="2.2" height="2.2" transform="rotate(45 0 0)" />
          <rect x="2.6" y="-4.8" width="2.2" height="2.2" transform="rotate(-45 0 0)" />
          <rect x="-4.8" y="2.6" width="2.2" height="2.2" transform="rotate(-45 0 0)" />
        </g>
      </g>
      <path d="M10 23.4h4l0.8 2.8H9.2L10 23.4Z" fill="#b7b3a7" stroke="#6e6b63" strokeWidth="0.7" />
      <rect x="5.8" y="25.8" width="12.4" height="2.2" rx="1.1" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.7" />
    </>
  ),

  search: (
    <>
      <rect x="3.6" y="6.2" width="16" height="20" rx="1" fill="url(#xpg-paper)" stroke="#7d8797" strokeWidth="0.8" />
      <g stroke="#a7b4c8" strokeWidth="0.9">
        <path d="M6 10h11M6 12.6h11M6 15.2h8M6 17.8h10M6 20.4h6" />
      </g>
      <circle cx="20.4" cy="19.6" r="6.2" fill="#cfeaff" fillOpacity="0.75" stroke="#2d5f8f" strokeWidth="1.6" />
      <path d="M24.8 24.2l5 5" stroke="#8a5a2d" strokeWidth="3" strokeLinecap="round" />
      <path d="M17.6 17.2c1.6-1.2 4-1.2 5.6 0" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
    </>
  ),

  help: (
    <>
      <path d="M5.4 6.2c0-1.2 1-2.2 2.2-2.2h17c1.2 0 2.2 1 2.2 2.2v19.6c0 1.2-1 2.2-2.2 2.2h-17c-1.2 0-2.2-1-2.2-2.2V6.2Z" fill="url(#xpg-blue)" stroke="#123e8c" strokeWidth="1" />
      <path d="M10 6.2h12V25H10z" fill="#f8f8f2" opacity="0.94" />
      <text x="16" y="21.4" textAnchor="middle" fontSize="15.4" fontWeight="bold" fontFamily="Arial, sans-serif" fill="#e8a33d" stroke="#8a5a12" strokeWidth="0.4">?</text>
      <path d="M5.4 24.4h22.4v2.2c0 .7-.6 1.2-1.2 1.2H6.6c-.7 0-1.2-.5-1.2-1.2v-2.2Z" fill="#123e8c" opacity="0.35" />
    </>
  ),

  notepad: (
    <>
      <rect x="4.8" y="3.8" width="20.4" height="24.4" rx="1.4" fill="url(#xpg-paper)" stroke="#7d8797" strokeWidth="0.9" />
      <rect x="4.8" y="3.8" width="20.4" height="4.4" rx="1.4" fill="#4f7bc4" />
      <g stroke="#a7b4c8" strokeWidth="1">
        <path d="M8 12h13.4M8 15h13.4M8 18h10.4M8 21h12M8 24h7.4" />
      </g>
      <g fill="#2f5fb8">
        <circle cx="8.4" cy="5.9" r="1.1" />
        <circle cx="12.4" cy="5.9" r="1.1" />
        <circle cx="16.4" cy="5.9" r="1.1" />
        <circle cx="20.4" cy="5.9" r="1.1" />
      </g>
      <g transform="rotate(35 24 24)">
        <rect x="22.2" y="18.2" width="4" height="11" rx="0.6" fill="#f2c540" stroke="#9c7205" strokeWidth="0.6" />
        <path d="M22.2 29.2h4l-2 3.4-2-3.4Z" fill="#e8c9a0" stroke="#9c7205" strokeWidth="0.5" />
        <path d="M23.2 32l1 3 0.8-3.2-0.9-0.6-0.9 0.8Z" fill="#2b2b2b" />
      </g>
    </>
  ),

  volume: (
    <>
      <path d="M3.4 12.4h5L14 7.6v16.8l-5.6-4.8h-5v-7.2Z" fill="url(#xpg-blue)" stroke="#144d9c" strokeWidth="0.9" />
      <path d="M17.8 11.4c2 2.4 2 6.8 0 9.2" fill="none" stroke="#3f7bd0" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M21 8.8c3.4 4 3.4 10.4 0 14.4" fill="none" stroke="#6fa3e6" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),

  network: (
    <>
      <rect x="1.8" y="6.4" width="16" height="11.8" rx="1.4" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.8" />
      <rect x="3.4" y="8" width="12.8" height="8" fill="url(#xpg-screen)" />
      <path d="M7.6 18.2h4.4l0.7 2.4H6.9l0.7-2.4Z" fill="#b7b3a7" />
      <rect x="5" y="20.6" width="9.6" height="1.8" rx="0.9" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.6" />
      <rect x="14.6" y="14.6" width="15.6" height="11.8" rx="1.4" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.8" />
      <rect x="16.2" y="16.2" width="12.4" height="8" fill="url(#xpg-screen)" />
      <path d="M20.4 26.4h4.4l0.7 2H19.7l0.7-2Z" fill="#b7b3a7" />
      <rect x="17.8" y="28.4" width="9.6" height="1.6" rx="0.8" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="0.6" />
      <path d="M9.8 22.4c3.2 3 7.4 3 10.4 0.6" fill="none" stroke="#3f9e3a" strokeWidth="1.2" strokeDasharray="2 1.4" />
    </>
  ),

  flag: (
    <g transform="rotate(-5 16 16)">
      <path d="M3 6.2l11-3v10.2L3 16.2V6.2Z" fill="url(#xpg-flag-red)" stroke="#fff" strokeWidth="0.9" />
      <path d="M15.6 2.8l12.6 3.4v10L15.6 13V2.8Z" fill="url(#xpg-flag-green)" stroke="#fff" strokeWidth="0.9" />
      <path d="M3 17.8l11-2.8v10.2L3 28.2V17.8Z" fill="url(#xpg-flag-blue)" stroke="#fff" strokeWidth="0.9" />
      <path d="M15.6 14.6l12.6 3.2v10l-12.6-3.4V14.6Z" fill="url(#xpg-flag-yellow)" stroke="#fff" strokeWidth="0.9" />
      <path d="M3 6.2l11-3 1.6 0.4v10.2l-1.6 0.4L3 16.2V6.2Z" fill="#fff" opacity="0.12" />
    </g>
  ),

  power: (
    <>
      <circle cx="16" cy="16" r="12.4" fill="url(#xpg-red)" stroke="#8f2413" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="9.8" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M16 8.6v7.6" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M10.8 11.8a7.4 7.4 0 1 0 10.4 0" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),

  logoff: (
    <>
      <path d="M3.4 10.4h12.2v13.2H3.4z" fill="url(#xpg-blue)" opacity="0.35" />
      <circle cx="9.6" cy="17" r="8" fill="url(#xpg-yellow)" stroke="#8a6205" strokeWidth="1" />
      <circle cx="9.6" cy="17" r="2.6" fill="#fdf6d8" stroke="#8a6205" strokeWidth="0.7" />
      <path d="M16 15.2h13v3.6h-3v3h-3.4v-3h-6.6z" fill="url(#xpg-yellow)" stroke="#8a6205" strokeWidth="0.9" />
      <path d="M23 18.8v3h3v-3" fill="none" stroke="#8a6205" strokeWidth="0.8" />
      <path d="M12.4 12.6l3.4 1.8" stroke="#fff8cf" strokeWidth="1" opacity="0.8" />
    </>
  ),

  clock: (
    <>
      <circle cx="16" cy="16" r="12.2" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="9.8" fill="#fdfdf7" stroke="#b9b3a1" strokeWidth="0.8" />
      <g stroke="#5b5b52" strokeWidth="0.8">
        <path d="M16 7.4v1.6M16 23v1.6M7.4 16h1.6M23 16h1.6" />
      </g>
      <path d="M16 16V9.8" stroke="#2b2b2b" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 16l4.6 3.2" stroke="#2b2b2b" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="1.3" fill="#c22c1a" />
    </>
  ),

  user: (
    <>
      <circle cx="16" cy="16" r="12.2" fill="url(#xpg-blue)" stroke="#144d9c" strokeWidth="1" />
      <circle cx="16" cy="12.4" r="4.4" fill="#f0c9a0" stroke="#8c5a2d" strokeWidth="0.7" />
      <path d="M7.4 25.4c0.6-5 4.4-7.4 8.6-7.4s8 2.4 8.6 7.4" fill="#e9edf5" stroke="#8a93a0" strokeWidth="0.8" />
      <path d="M16 9.4c-2.4 0-4 1.6-4.4 4 1-1.2 2.4-1.8 4.4-1.8s3.4 0.6 4.4 1.8c-0.4-2.4-2-4-4.4-4Z" fill="#3a3a3a" />
    </>
  ),

  error: (
    <>
      <circle cx="16" cy="16" r="12.4" fill="url(#xpg-red)" stroke="#8f2413" strokeWidth="1.2" />
      <path d="M11 11l10 10M21 11L11 21" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    </>
  ),

  warning: (
    <>
      <path d="M16 3.2L30 28.2H2L16 3.2Z" fill="url(#xpg-yellow)" stroke="#8a6205" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M16 10.4v9.2" stroke="#3a2a00" strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="24" r="1.8" fill="#3a2a00" />
    </>
  ),

  info: (
    <>
      <circle cx="16" cy="16" r="12.4" fill="url(#xpg-blue)" stroke="#144d9c" strokeWidth="1.2" />
      <circle cx="16" cy="9.8" r="2" fill="#fff" />
      <rect x="14.2" y="13.4" width="3.6" height="9.8" rx="1.8" fill="#fff" />
    </>
  ),

  fileTxt: (
    <>
      <path d="M6.4 2.8h13.2l6 6v20.4H6.4V2.8Z" fill="url(#xpg-paper)" stroke="#78818f" strokeWidth="0.9" />
      <path d="M19.6 2.8l6 6h-6v-6Z" fill="#c8d2df" stroke="#78818f" strokeWidth="0.8" />
      <g stroke="#9fb0c6" strokeWidth="1">
        <path d="M9.6 13h11M9.6 16h11M9.6 19h8M9.6 22h9.6M9.6 25h6" />
      </g>
    </>
  ),

  filePdf: (
    <>
      <path d="M6.4 2.8h13.2l6 6v20.4H6.4V2.8Z" fill="url(#xpg-paper)" stroke="#78818f" strokeWidth="0.9" />
      <path d="M19.6 2.8l6 6h-6v-6Z" fill="#c8d2df" stroke="#78818f" strokeWidth="0.8" />
      <rect x="8.4" y="15.4" width="14.2" height="7.6" rx="0.8" fill="#c22c1a" />
      <text x="15.5" y="21.4" textAnchor="middle" fontSize="6" fontFamily="Arial, sans-serif" fontWeight="bold" fill="#fff">PDF</text>
      <g stroke="#9fb0c6" strokeWidth="1">
        <path d="M9.6 11h6M9.6 26h10" />
      </g>
    </>
  ),

  drive: (
    <>
      <path d="M4 11.4c0-1.4 1.1-2.4 2.4-2.4h19.2c1.3 0 2.4 1 2.4 2.4v9.2c0 1.4-1.1 2.4-2.4 2.4H6.4c-1.3 0-2.4-1-2.4-2.4v-9.2Z" fill="url(#xpg-metal)" stroke="#6e6b63" strokeWidth="1" />
      <rect x="6.2" y="12.4" width="19.6" height="2.2" rx="1.1" fill="#8e8b82" />
      <circle cx="25.4" cy="19" r="1.3" fill="#56b84c" stroke="#2d6b27" strokeWidth="0.4" />
      <path d="M4 21.6h24v3.2c0 1.2-1 2.2-2.2 2.2H6.2C5 27 4 26 4 24.8v-3.2Z" fill="#b7b3a7" stroke="#6e6b63" strokeWidth="0.8" />
    </>
  ),

  /* ── Small chrome glyphs ─────────────────────────────────────── */
  back: (
    <>
      <circle cx="16" cy="16" r="12" fill="url(#xpg-green)" stroke="#2c6a1e" strokeWidth="1" />
      <path d="M19.6 8.4L11 16l8.6 7.6" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  forward: (
    <>
      <circle cx="16" cy="16" r="12" fill="url(#xpg-grey)" stroke="#6e6b63" strokeWidth="1" />
      <path d="M12.4 8.4L21 16l-8.6 7.6" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  up: (
    <>
      {FOLDER_BACK}
      {FOLDER_FRONT}
      <path d="M16 24.8V13.4M11.8 17.2L16 12.6l4.2 4.6" fill="none" stroke="#1d4f9e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  home: (
    <>
      <path d="M4 15.6L16 5l12 10.6" fill="none" stroke="#8a6d2f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 14v12.4h18V14" fill="#f3e5bb" stroke="#8a6d2f" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="13.4" y="19" width="5.2" height="7.4" fill="#8a6d2f" />
    </>
  ),
  refresh: (
    <>
      <path d="M26 16a10 10 0 1 1-3-7.1" fill="none" stroke="#2f7d32" strokeWidth="3" strokeLinecap="round" />
      <path d="M27.6 4.8v6h-6" fill="none" stroke="#2f7d32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  stop: (
    <>
      <rect x="6" y="6" width="20" height="20" rx="3" fill="url(#xpg-red)" stroke="#8f2413" strokeWidth="1.2" />
      <path d="M11 11l10 10M21 11L11 21" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  star: (
    <path d="M16 3.4L20 12l9.4 1.2-6.9 6.3 1.8 9.2L16 24.4l-8.3 4.3 1.8-9.2-6.9-6.3L12 12l4-8.6Z" fill="url(#xpg-yellow)" stroke="#8a6205" strokeWidth="1.1" strokeLinejoin="round" />
  ),
  history: (
    <>
      <circle cx="16" cy="16" r="12" fill="url(#xpg-blue)" stroke="#144d9c" strokeWidth="1" />
      <path d="M16 8.4V16l5.4 3" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.8 6.4v5h5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  mail: (
    <>
      <rect x="2.8" y="7.4" width="26.4" height="17.4" rx="1.6" fill="url(#xpg-paper)" stroke="#4f6b93" strokeWidth="1" />
      <path d="M3.8 8.6L16 17.8 28.2 8.6" fill="none" stroke="#6b8fc4" strokeWidth="1.5" strokeLinejoin="round" />
    </>
  ),
  print: (
    <>
      <rect x="8" y="2.8" width="16" height="8" rx="1" fill="#fff" stroke="#7a7563" strokeWidth="1" />
      <rect x="3" y="9" width="26" height="12" rx="2" fill="url(#xpg-grey)" stroke="#7a7563" strokeWidth="1" />
      <circle cx="25" cy="13" r="1.4" fill="#56b84c" stroke="#fff" strokeWidth="0.5" />
      <rect x="7.4" y="16.6" width="17.2" height="12.4" rx="1" fill="#fff" stroke="#7a7563" strokeWidth="1" />
      <g stroke="#9a9584" strokeWidth="1.1">
        <path d="M10.6 20h10.8M10.6 22.6h10.8M10.6 25.2h7" />
      </g>
    </>
  ),
  views: (
    <>
      <rect x="3" y="3" width="11" height="11" rx="1" fill="#9ec8f0" stroke="#2d5f8f" strokeWidth="0.8" />
      <rect x="18" y="3" width="11" height="11" rx="1" fill="#9ec8f0" stroke="#2d5f8f" strokeWidth="0.8" />
      <rect x="3" y="18" width="11" height="11" rx="1" fill="#9ec8f0" stroke="#2d5f8f" strokeWidth="0.8" />
      <rect x="18" y="18" width="11" height="11" rx="1" fill="#9ec8f0" stroke="#2d5f8f" strokeWidth="0.8" />
    </>
  ),
  list: (
    <g fill="#2d5f8f">
      <rect x="4" y="6" width="4" height="4" rx="0.8" />
      <rect x="10" y="6.6" width="18" height="2.8" rx="1.2" />
      <rect x="4" y="14" width="4" height="4" rx="0.8" />
      <rect x="10" y="14.6" width="18" height="2.8" rx="1.2" />
      <rect x="4" y="22" width="4" height="4" rx="0.8" />
      <rect x="10" y="22.6" width="18" height="2.8" rx="1.2" />
    </g>
  ),
  folders: (
    <>
      {FOLDER_BACK}
      {FOLDER_FRONT}
      <path d="M11 17.8h10M11 21h7" stroke="#7a4d00" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  pencil: (
    <>
      <path d="M6 26l2-7L22.4 4.6a2.4 2.4 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4L13 24l-7 2Z" fill="url(#xpg-yellow)" stroke="#8a6205" strokeWidth="1" strokeLinejoin="round" />
      <path d="M8 19l5 5" stroke="#8a6205" strokeWidth="1" />
    </>
  ),
}

export const ICON_NAMES = Object.keys(ICONS)

export default function XpIcon({ name, size = 32, className = '', title }) {
  const glyph = ICONS[name] ?? ICONS.folder
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {glyph}
    </svg>
  )
}
