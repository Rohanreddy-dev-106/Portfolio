import styles from './Projects.module.css'

const INK = '#221E13'
const PAPER = '#E9DDB8'
const PAPER_LITE = '#F1E6C4'
const ACCENT = '#1D4ED8'

const URLS = {
  vision: 'pulpfibril.net/analysis',
  dashboard: 'datalens.app/workspace',
  streamlit: 'astrodenoise.app/clean',
  commerce: 'couple-co.shop',
}

function Chrome({ kind }) {
  return (
    <div className={styles.mockChrome}>
      <span className={styles.mockLights}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.mockUrl}>{URLS[kind]}</span>
      <span className={styles.mockMenu}>≡</span>
    </div>
  )
}

function VisionScene() {
  return (
    <svg viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" role="presentation">
      <rect width="240" height="120" fill="#DED3B2" />
      <line x1="120" y1="0" x2="120" y2="120" stroke={INK} strokeWidth="1.5" />
      <text x="8" y="13" fontSize="6" fill={INK} fontFamily="monospace" letterSpacing="1">
        INPUT
      </text>
      <text x="128" y="13" fontSize="6" fill={INK} fontFamily="monospace" letterSpacing="1">
        DETECTED
      </text>

      <g stroke={INK} strokeWidth="1.1" fill="none" opacity="0.8">
        <path d="M6 34 C 30 18, 46 58, 72 40 S 104 26, 114 44" />
        <path d="M6 50 C 26 40, 42 66, 66 58 S 98 48, 114 62" />
        <path d="M6 70 C 34 58, 52 88, 78 72 S 104 64, 114 78" />
        <path d="M6 92 C 28 82, 48 104, 70 92 S 100 88, 114 96" />
        <path d="M22 24 C 40 44, 56 24, 78 34 S 100 20, 114 30" />
      </g>

      <g stroke={INK} strokeWidth="1.1" fill="none" opacity="0.8">
        <path d="M126 34 C 150 18, 166 58, 192 40 S 224 26, 234 44" />
        <path d="M126 50 C 146 40, 162 66, 186 58 S 218 48, 234 62" />
        <path d="M126 70 C 154 58, 172 88, 198 72 S 224 64, 234 78" />
        <path d="M126 92 C 148 82, 168 104, 190 92 S 220 88, 234 96" />
      </g>

      <g stroke={ACCENT} strokeWidth="1" strokeDasharray="2.5 2" fill="none">
        <rect x="132" y="28" width="30" height="20" />
        <rect x="180" y="50" width="34" height="22" />
        <rect x="152" y="72" width="26" height="16" />
      </g>
      <text x="132" y="25" fontSize="4.5" fill={ACCENT} fontFamily="monospace">
        FIBRIL 01
      </text>
      <text x="180" y="47" fontSize="4.5" fill={ACCENT} fontFamily="monospace">
        FIBRIL 02
      </text>
      <text x="180" y="90" fontSize="4.5" fill={ACCENT} fontFamily="monospace">
        FIBRIL 03
      </text>
    </svg>
  )
}

function DashboardScene() {
  const bars = [26, 40, 18, 46, 34, 52, 30, 44]
  return (
    <svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice" role="presentation">
      <rect width="240" height="140" fill="#DED3B2" />

      <rect width="46" height="140" fill={INK} />
      <rect x="10" y="14" width="26" height="5" fill={PAPER_LITE} />
      <rect x="10" y="32" width="20" height="3" fill={PAPER_LITE} opacity="0.55" />
      <rect x="10" y="43" width="24" height="3" fill={PAPER_LITE} opacity="0.55" />
      <rect x="10" y="54" width="16" height="3" fill={PAPER_LITE} opacity="0.55" />

      <rect x="56" y="10" width="76" height="54" fill={PAPER} stroke={INK} />
      <text x="62" y="20" fontSize="5" fill={INK} fontFamily="monospace">
        ROWS
      </text>
      <text x="62" y="38" fontSize="13" fill={ACCENT} fontFamily="monospace" fontWeight="bold">
        1,284
      </text>
      <rect x="62" y="46" width="40" height="3" fill={INK} opacity="0.5" />

      <rect x="138" y="10" width="94" height="54" fill={PAPER} stroke={INK} />
      <text x="144" y="20" fontSize="5" fill={INK} fontFamily="monospace">
        FORECAST
      </text>
      <polyline
        points="144,54 156,44 168,48 180,34 192,40 204,26 224,30"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.5"
      />
      <circle cx="224" cy="30" r="2" fill={ACCENT} />

      <rect x="56" y="72" width="176" height="58" fill={PAPER} stroke={INK} />
      <g>
        {bars.map((height, index) => (
          <rect
            key={index}
            x={64 + index * 20}
            y={120 - height}
            width="12"
            height={height}
            fill={index % 2 === 0 ? INK : ACCENT}
          />
        ))}
      </g>
      <line x1="60" y1="122" x2="228" y2="122" stroke={INK} />
    </svg>
  )
}

function StreamlitScene() {
  return (
    <svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice" role="presentation">
      <rect width="240" height="130" fill="#DED3B2" />
      <text x="10" y="15" fontSize="6" fill={INK} fontFamily="monospace" letterSpacing="1">
        ASTRODENOISE / CLEAN
      </text>

      <rect x="10" y="24" width="104" height="70" fill={PAPER} stroke={INK} />
      <circle cx="62" cy="59" r="20" fill="none" stroke={INK} strokeWidth="1" />
      <circle cx="62" cy="59" r="9" fill={INK} opacity="0.75" />
      {Array.from({ length: 14 }).map((_, index) => (
        <circle
          key={index}
          cx={18 + ((index * 37) % 88)}
          cy={30 + ((index * 23) % 58)}
          r={index % 3 === 0 ? 1.4 : 0.8}
          fill={INK}
          opacity={0.5}
        />
      ))}
      <text x="18" y="88" fontSize="4.5" fill={INK} fontFamily="monospace">
        NOISY
      </text>

      <rect x="126" y="24" width="104" height="70" fill={PAPER} stroke={INK} />
      <circle cx="178" cy="59" r="20" fill="none" stroke={ACCENT} strokeWidth="1.2" />
      <circle cx="178" cy="59" r="9" fill={INK} opacity="0.9" />
      <g fill={ACCENT} opacity="0.75">
        <circle cx="148" cy="36" r="0.9" />
        <circle cx="204" cy="46" r="0.7" />
        <circle cx="212" cy="74" r="0.9" />
        <circle cx="150" cy="78" r="0.7" />
      </g>
      <text x="134" y="88" fontSize="4.5" fill={ACCENT} fontFamily="monospace">
        DENOISED
      </text>

      <rect x="10" y="102" width="104" height="17" fill={PAPER} stroke={INK} />
      <text x="16" y="113" fontSize="5" fill={INK} fontFamily="monospace">
        PSNR 28.4 dB
      </text>
      <rect x="126" y="102" width="104" height="17" fill={PAPER} stroke={INK} />
      <text x="132" y="113" fontSize="5" fill={INK} fontFamily="monospace">
        SSIM 0.842
      </text>
    </svg>
  )
}

function CommerceScene() {
  const products = [
    { x: 14, y: 24, name: 'MUG', price: '₹249' },
    { x: 88, y: 24, name: 'TEE', price: '₹899' },
    { x: 162, y: 24, name: 'CARD', price: '₹149' },
    { x: 14, y: 78, name: 'PRINT', price: '₹599' },
    { x: 88, y: 78, name: 'BOX', price: '₹1,299' },
    { x: 162, y: 78, name: 'SET', price: '₹749' },
  ]

  return (
    <svg viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice" role="presentation">
      <rect width="240" height="140" fill="#DED3B2" />
      <rect width="240" height="18" fill={INK} />
      <text x="8" y="12" fontSize="5.5" fill={PAPER_LITE} fontFamily="monospace" letterSpacing="1">
        COUPLE-CO
      </text>
      <text x="196" y="12" fontSize="5" fill={PAPER_LITE} fontFamily="monospace">
        CART 3
      </text>

      <rect x="8" y="22" width="224" height="14" fill={PAPER} stroke={INK} />
      <text x="14" y="31" fontSize="5" fill={INK} fontFamily="monospace">
        FOR TWO / CURATED GIFTS
      </text>

      {products.map((p) => (
        <g key={p.name}>
          <rect x={p.x} y={p.y} width="66" height="42" fill={PAPER} stroke={INK} strokeWidth="1" />
          <rect x={p.x + 6} y={p.y + 5} width="54" height="21" fill="#CFC39E" />
          <circle cx={p.x + 33} cy={p.y + 15} r="6" fill="none" stroke={INK} strokeWidth="1" />
          <path
            d={`M${p.x + 28} ${p.y + 18} l5 -6 l5 6 z`}
            fill={INK}
            opacity="0.65"
          />
          <text x={p.x + 6} y={p.y + 33} fontSize="4.5" fill={INK} fontFamily="monospace">
            {p.name}
          </text>
          <text
            x={p.x + 6}
            y={p.y + 39}
            fontSize="5.5"
            fill={ACCENT}
            fontFamily="monospace"
            fontWeight="bold"
          >
            {p.price}
          </text>
        </g>
      ))}
    </svg>
  )
}

const SCENES = {
  vision: VisionScene,
  dashboard: DashboardScene,
  streamlit: StreamlitScene,
  commerce: CommerceScene,
}

export default function ProjectMock({ kind }) {
  const Scene = SCENES[kind] || DashboardScene

  return (
    <div className={styles.mock} aria-hidden="true">
      <Chrome kind={kind} />
      <div className={styles.mockScreen}>
        <Scene />
      </div>
    </div>
  )
}
