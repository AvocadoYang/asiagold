import { useId } from 'react'

/**
 * 亞洲珠寶銀樓 品牌金條（純 SVG 繪製）
 * 正面壓印 Logo：橢圓外框、光芒、鑽石與 AsiA 字樣，以及 9999 純度標示。
 */
export default function GoldBar({ className, weight = '1 兩' }: { className?: string; weight?: string }) {
  const id = useId().replace(/:/g, '')
  const g = (n: string) => `${n}-${id}`

  // 光芒：以鑽石上方為中心呈扇形散開
  const rays = Array.from({ length: 11 }, (_, i) => {
    const a = (-150 + i * 12) * (Math.PI / 180)
    const r1 = 26
    const r2 = i === 5 ? 40 : i % 2 ? 34 : 37
    const cx = 100
    const cy = 112
    return {
      x1: cx + Math.cos(a) * r1,
      y1: cy + Math.sin(a) * r1,
      x2: cx + Math.cos(a) * r2,
      y2: cy + Math.sin(a) * r2,
    }
  })

  return (
    <svg
      viewBox="0 0 200 320"
      className={className}
      role="img"
      aria-label="亞洲珠寶銀樓 9999 純金金條"
    >
      <defs>
        {/* 金條本體：斜向多段金色漸層，模擬金屬反光 */}
        <linearGradient id={g('body')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.18" stopColor="#f3c94a" />
          <stop offset="0.42" stopColor="#d9a21c" />
          <stop offset="0.58" stopColor="#f7d76a" />
          <stop offset="0.8" stopColor="#c48a12" />
          <stop offset="1" stopColor="#8f5f05" />
        </linearGradient>
        {/* 壓印面：稍微平一點的金色 */}
        <linearGradient id={g('face')} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f9dc7a" />
          <stop offset="0.45" stopColor="#e9b532" />
          <stop offset="0.7" stopColor="#f5d062" />
          <stop offset="1" stopColor="#c99016" />
        </linearGradient>
        {/* 壓印圖案本身的顏色 */}
        <linearGradient id={g('stamp')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7ae2a" />
          <stop offset="1" stopColor="#d39b1c" />
        </linearGradient>
        <radialGradient id={g('gloss')} cx="0.3" cy="0.18" r="0.7">
          <stop offset="0" stopColor="#fffbe6" stopOpacity="0.85" />
          <stop offset="0.35" stopColor="#fff3c4" stopOpacity="0.2" />
          <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g('shine')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>

        {/* 壓印浮雕：左上亮邊 + 右下暗邊 */}
        <filter id={g('emboss')} x="-10%" y="-10%" width="120%" height="120%">
          <feOffset in="SourceAlpha" dx="-0.9" dy="-0.9" result="o1" />
          <feFlood floodColor="#fff7d6" floodOpacity="0.95" />
          <feComposite in2="o1" operator="in" result="hl" />
          <feOffset in="SourceAlpha" dx="1.1" dy="1.1" result="o2" />
          <feFlood floodColor="#7a4f05" floodOpacity="0.75" />
          <feComposite in2="o2" operator="in" result="sh" />
          <feMerge>
            <feMergeNode in="hl" />
            <feMergeNode in="sh" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* 內凹的壓印面邊框 */}
        <filter id={g('inset')} x="-5%" y="-5%" width="110%" height="110%">
          <feOffset in="SourceAlpha" dx="1.5" dy="1.5" result="o1" />
          <feFlood floodColor="#fff4c8" floodOpacity="0.9" />
          <feComposite in2="o1" operator="in" result="hl" />
          <feOffset in="SourceAlpha" dx="-1.5" dy="-1.5" result="o2" />
          <feFlood floodColor="#8a5a06" floodOpacity="0.6" />
          <feComposite in2="o2" operator="in" result="sh" />
          <feMerge>
            <feMergeNode in="hl" />
            <feMergeNode in="sh" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={g('clip')}>
          <rect x="6" y="6" width="188" height="308" rx="30" />
        </clipPath>
      </defs>

      {/* 本體 */}
      <rect x="6" y="6" width="188" height="308" rx="30" fill={`url(#${g('body')})`} />
      {/* 壓印面 */}
      <rect
        x="20"
        y="20"
        width="160"
        height="280"
        rx="20"
        fill={`url(#${g('face')})`}
        filter={`url(#${g('inset')})`}
      />

      {/* ===== Logo 壓印 ===== */}
      <g filter={`url(#${g('emboss')})`} fill={`url(#${g('stamp')})`} stroke="none">
        {/* 橢圓外框（左右較粗，呼應原 Logo） */}
        <path
          fillRule="evenodd"
          d="M100 58 C148 58 170 92 170 128 C170 164 148 198 100 198 C52 198 30 164 30 128 C30 92 52 58 100 58 Z
             M100 66 C132 66 150 94 150 128 C150 162 132 190 100 190 C68 190 50 162 50 128 C50 94 68 66 100 66 Z"
        />
        {/* 光芒 */}
        <g stroke={`url(#${g('stamp')})`} strokeWidth="2.2" strokeLinecap="round">
          {rays.map((r, i) => (
            <line key={i} {...r} />
          ))}
        </g>
        {/* 鑽石 */}
        <g>
          <path d="M83 112 L117 112 L124 120 L100 146 L76 120 Z" />
        </g>
        {/* AsiA */}
        <text
          x="100"
          y="176"
          textAnchor="middle"
          fontFamily="'Arial Rounded MT Bold', 'Nunito', 'Noto Sans TC', sans-serif"
          fontWeight="700"
          fontSize="27"
          letterSpacing="1"
        >
          AsiA
        </text>
      </g>
      {/* 鑽石刻面線（壓在鑽石上的凹線） */}
      <g stroke="#a56f0a" strokeOpacity="0.55" strokeWidth="0.8" fill="none">
        <path d="M76 120 L124 120" />
        <path d="M90 112 L86 120 L100 146 L114 120 L110 112" />
        <path d="M100 112 L94 120 M100 112 L106 120 M86 120 L94 120 L100 146 M106 120 L114 120" />
      </g>

      {/* 純度與重量 */}
      <g
        filter={`url(#${g('emboss')})`}
        fill={`url(#${g('stamp')})`}
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', 'Times New Roman', serif"
        fontWeight="600"
      >
        <text x="100" y="238" fontSize="40" letterSpacing="2" style={{ fontVariantNumeric: 'lining-nums' }}>
          9999
        </text>
        <text x="100" y="262" fontSize="12" letterSpacing="4">
          FINE GOLD
        </text>
        <text
          x="100"
          y="284"
          fontSize="11"
          letterSpacing="1"
          fontFamily="'Noto Serif TC', serif"
          fontWeight="700"
        >
          亞洲珠寶銀樓・{weight}
        </text>
      </g>

      {/* 光澤 + 掃光 */}
      <g clipPath={`url(#${g('clip')})`} style={{ mixBlendMode: 'screen' }}>
        <rect x="6" y="6" width="188" height="308" fill={`url(#${g('gloss')})`} />
        <rect
          className="goldbar__shine"
          x="-120"
          y="-40"
          width="70"
          height="420"
          fill={`url(#${g('shine')})`}
          transform="rotate(20 100 160)"
        />
      </g>
      {/* 外緣細亮邊 */}
      <rect
        x="6.5"
        y="6.5"
        width="187"
        height="307"
        rx="29.5"
        fill="none"
        stroke="#fff3c0"
        strokeOpacity="0.6"
      />
    </svg>
  )
}
