/*
 * Original, procedurally drawn wallpapers inspired by the early-2000s desktop era.
 * No Microsoft artwork is used; every shape is drawn here.
 */

function BlissWallpaper() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d5fd1" />
          <stop offset="0.55" stopColor="#5aa0ec" />
          <stop offset="1" stopColor="#b7d9f5" />
        </linearGradient>
        <linearGradient id="wp-hill-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fcf58" />
          <stop offset="1" stopColor="#3f8c2c" />
        </linearGradient>
        <linearGradient id="wp-hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a4e06b" />
          <stop offset="0.6" stopColor="#57a83a" />
          <stop offset="1" stopColor="#2f6f22" />
        </linearGradient>
        <linearGradient id="wp-hill-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b6ec7c" />
          <stop offset="0.45" stopColor="#64b642" />
          <stop offset="1" stopColor="#245c19" />
        </linearGradient>
        <radialGradient id="wp-cloud" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wp-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8d8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff8d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wp-vignette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="0.4" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#wp-sky)" />
      <circle cx="1180" cy="150" r="330" fill="url(#wp-sun)" />

      <g fill="url(#wp-cloud)">
        <ellipse cx="260" cy="200" rx="250" ry="96" />
        <ellipse cx="390" cy="168" rx="170" ry="70" />
        <ellipse cx="150" cy="238" rx="180" ry="62" />
        <ellipse cx="1180" cy="300" rx="300" ry="100" />
        <ellipse cx="1340" cy="258" rx="180" ry="66" />
        <ellipse cx="1010" cy="332" rx="190" ry="64" />
        <ellipse cx="700" cy="130" rx="220" ry="72" />
        <ellipse cx="820" cy="106" rx="150" ry="48" />
        <ellipse cx="480" cy="420" rx="220" ry="58" opacity="0.5" />
      </g>

      <path
        d="M0 610 C 210 540, 420 528, 640 570 C 880 616, 1120 612, 1600 520 L1600 900 L0 900 Z"
        fill="url(#wp-hill-back)"
      />
      <path
        d="M0 690 C 260 590, 560 560, 860 622 C 1120 676, 1370 662, 1600 600 L1600 900 L0 900 Z"
        fill="url(#wp-hill-mid)"
      />
      <path
        d="M0 770 C 280 660, 640 636, 980 700 C 1240 750, 1440 746, 1600 700 L1600 900 L0 900 Z"
        fill="url(#wp-hill-front)"
      />
      <path
        d="M0 790 C 300 690, 680 668, 1000 726 C 1260 772, 1450 770, 1600 730"
        fill="none"
        stroke="#d6f7a6"
        strokeOpacity="0.35"
        strokeWidth="16"
      />
      <rect width="1600" height="900" fill="url(#wp-vignette)" />
    </svg>
  )
}

function AzulWallpaper() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wp-azul" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#073a9c" />
          <stop offset="0.55" stopColor="#1a63d6" />
          <stop offset="1" stopColor="#5aa3ef" />
        </linearGradient>
        <linearGradient id="wp-azul-wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#wp-azul)" />
      <path d="M0 660 C 320 540, 640 760, 960 620 C 1200 518, 1420 560, 1600 660 L1600 900 L0 900 Z" fill="url(#wp-azul-wave)" />
      <path d="M0 760 C 360 650, 700 840, 1040 710 C 1280 620, 1460 660, 1600 730 L1600 900 L0 900 Z" fill="#06317f" opacity="0.35" />
      <circle cx="1200" cy="210" r="240" fill="#ffffff" opacity="0.05" />
      <circle cx="1200" cy="210" r="140" fill="#ffffff" opacity="0.05" />
    </svg>
  )
}

function SunsetWallpaper() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wp-sunset" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2a66" />
          <stop offset="0.42" stopColor="#a24a6b" />
          <stop offset="0.7" stopColor="#f08a4b" />
          <stop offset="1" stopColor="#ffd27a" />
        </linearGradient>
        <radialGradient id="wp-sunlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.35" stopColor="#ffdc8a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffb35e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wp-ridge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b2b4f" />
          <stop offset="1" stopColor="#1c142e" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#wp-sunset)" />
      <circle cx="1080" cy="560" r="320" fill="url(#wp-sunlow)" />
      <circle cx="1080" cy="560" r="92" fill="#fff2c0" opacity="0.9" />
      <path d="M0 640 C 300 560, 560 600, 820 660 C 1120 730, 1360 690, 1600 620 L1600 900 L0 900 Z" fill="url(#wp-ridge)" opacity="0.85" />
      <path d="M0 730 C 280 660, 620 720, 920 760 C 1200 798, 1420 770, 1600 730 L1600 900 L0 900 Z" fill="#120d21" />
    </svg>
  )
}

function CrystalWallpaper() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wp-crystal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#04263d" />
          <stop offset="0.5" stopColor="#07556e" />
          <stop offset="1" stopColor="#0d8a8a" />
        </linearGradient>
        <linearGradient id="wp-crystal-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8ef5e8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#a8fff2" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8ef5e8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#wp-crystal)" />
      <path d="M-100 700 C 300 420, 620 860, 980 560 C 1240 348, 1440 420, 1700 620" fill="none" stroke="url(#wp-crystal-ribbon)" strokeWidth="150" strokeLinecap="round" />
      <path d="M-100 780 C 320 500, 660 940, 1020 640 C 1280 430, 1460 500, 1700 700" fill="none" stroke="url(#wp-crystal-ribbon)" strokeWidth="46" strokeLinecap="round" opacity="0.7" />
      <circle cx="1280" cy="220" r="160" fill="#a8fff2" opacity="0.08" />
      <circle cx="1280" cy="220" r="70" fill="#a8fff2" opacity="0.1" />
      <g fill="#bffff6" opacity="0.5">
        <circle cx="240" cy="180" r="2.4" />
        <circle cx="420" cy="120" r="1.8" />
        <circle cx="600" cy="250" r="2" />
        <circle cx="880" cy="150" r="1.6" />
        <circle cx="1100" cy="380" r="2.2" />
        <circle cx="320" cy="420" r="1.8" />
      </g>
    </svg>
  )
}

export const WALLPAPERS = [
  { id: 'bliss', component: BlissWallpaper },
  { id: 'azul', component: AzulWallpaper },
  { id: 'sunset', component: SunsetWallpaper },
  { id: 'crystal', component: CrystalWallpaper },
]

export function Wallpaper({ id, className = '' }) {
  const entry = WALLPAPERS.find((wallpaper) => wallpaper.id === id) ?? WALLPAPERS[0]
  const Art = entry.component
  return (
    <div className={`xp-wallpaper ${className}`} aria-hidden="true">
      <Art />
    </div>
  )
}
