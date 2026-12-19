export default function DjiDrone({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 240 132" width="188" height="104" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dji-shell" x1="78" y1="38" x2="162" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f7f8f9" />
          <stop offset="0.4" stopColor="#d5dbe1" />
          <stop offset="1" stopColor="#8d969e" />
        </linearGradient>
        <linearGradient id="dji-arm" x1="40" y1="30" x2="200" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e4e8ec" />
          <stop offset="1" stopColor="#7c858d" />
        </linearGradient>
        <radialGradient id="dji-glass" cx="0.32" cy="0.3" r="0.75">
          <stop stopColor="#9eb0c2" />
          <stop offset="0.4" stopColor="#2a3848" />
          <stop offset="1" stopColor="#090d12" />
        </radialGradient>
      </defs>

      <path d="M86 56 L34 34" stroke="url(#dji-arm)" strokeWidth="8" strokeLinecap="round" />
      <path d="M154 56 L206 34" stroke="url(#dji-arm)" strokeWidth="8" strokeLinecap="round" />
      <path d="M88 76 L40 104" stroke="url(#dji-arm)" strokeWidth="8" strokeLinecap="round" />
      <path d="M152 76 L200 104" stroke="url(#dji-arm)" strokeWidth="8" strokeLinecap="round" />

      <g className="dji-prop" style={{ transformOrigin: '28px 32px' }}>
        <ellipse cx="28" cy="32" rx="28" ry="6" fill="rgba(245,248,250,0.22)" />
        <path d="M2 32 H54" stroke="#f4f7f9" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M28 22 V42" stroke="#cfd6dc" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="28" cy="32" r="3.4" fill="#2a3138" />
      </g>
      <g className="dji-prop dji-prop-rev" style={{ transformOrigin: '212px 32px' }}>
        <ellipse cx="212" cy="32" rx="28" ry="6" fill="rgba(245,248,250,0.22)" />
        <path d="M186 32 H238" stroke="#f4f7f9" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M212 22 V42" stroke="#cfd6dc" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="212" cy="32" r="3.4" fill="#2a3138" />
      </g>
      <g className="dji-prop dji-prop-rev" style={{ transformOrigin: '34px 106px' }}>
        <ellipse cx="34" cy="106" rx="26" ry="5.5" fill="rgba(245,248,250,0.2)" />
        <path d="M10 106 H58" stroke="#f4f7f9" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M34 97 V115" stroke="#cfd6dc" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="34" cy="106" r="3.2" fill="#2a3138" />
      </g>
      <g className="dji-prop" style={{ transformOrigin: '206px 106px' }}>
        <ellipse cx="206" cy="106" rx="26" ry="5.5" fill="rgba(245,248,250,0.2)" />
        <path d="M182 106 H230" stroke="#f4f7f9" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M206 97 V115" stroke="#cfd6dc" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="206" cy="106" r="3.2" fill="#2a3138" />
      </g>

      <rect x="30" y="29" width="10" height="6" rx="2" fill="#3a434b" />
      <rect x="200" y="29" width="10" height="6" rx="2" fill="#3a434b" />
      <rect x="36" y="102" width="10" height="6" rx="2" fill="#3a434b" />
      <rect x="194" y="102" width="10" height="6" rx="2" fill="#3a434b" />

      <path
        d="M82 48 C82 38 94 32 120 32 C146 32 158 38 158 48 L160 74 C160 86 146 92 120 92 C94 92 80 86 80 74 Z"
        fill="url(#dji-shell)"
      />
      <path d="M96 42 H144" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="108" y="46" width="24" height="4" rx="2" fill="#6d767e" />
      <circle cx="98" cy="58" r="2.4" fill="#151b21" />
      <circle cx="142" cy="58" r="2.4" fill="#151b21" />
      <circle cx="86" cy="68" r="2.6" fill="#3dff9a" />
      <circle cx="154" cy="68" r="2.6" fill="#ff5d5d" />

      <path d="M106 88 H134 L130 100 H110 Z" fill="#2c343c" />
      <rect x="107" y="98" width="26" height="18" rx="6" fill="#14191e" />
      <circle cx="120" cy="107" r="7" fill="url(#dji-glass)" />
      <circle cx="117.5" cy="104.5" r="1.8" fill="#e7f1fb" fillOpacity="0.85" />
      <rect x="116" y="90" width="8" height="5" rx="1.5" fill="#d4b483" />
    </svg>
  )
}
