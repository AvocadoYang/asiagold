import { useId } from 'react'
import { motion, useTransform, type MotionValue } from 'framer-motion'
import { beanImages, logoBeanImages, seeded } from './beans'

/** 瓶身輪廓（viewBox 0 0 200 300，瓶口約在 y=40） */
const BODY =
  'M48 54 V68 Q48 80 34 90 Q30 93 30 102 V268 Q30 292 54 292 H146 Q170 292 170 268 V102 Q170 93 166 90 Q152 80 152 68 V54 Z'

type Inner = { x: number; y: number; s: number; img: number; leave: number; logo: boolean }

/** 瓶內堆疊的金豆：由下往上排，越上層越早被倒出 */
function makeInner(): Inner[] {
  const rand = seeded(888)
  const list: Inner[] = []
  const rows = [
    { y: 268, xs: [52, 82, 112, 142] },
    { y: 240, xs: [62, 96, 128, 156] },
    { y: 214, xs: [46, 78, 110, 142] },
    { y: 188, xs: [64, 98, 132] },
    { y: 164, xs: [54, 88, 122, 150] },
    { y: 140, xs: [74, 110, 140] },
    { y: 118, xs: [92, 124] },
  ]
  const total = rows.length
  rows.forEach((r, ri) => {
    r.xs.forEach((x, xi) => {
      list.push({
        x: x + (rand() - 0.5) * 6,
        y: r.y + (rand() - 0.5) * 5,
        s: 30 + rand() * 6,
        img: (ri + xi) % beanImages.length,
        // 瓶中隔著玻璃看得到幾顆壓印 logo 的金豆
        logo: (ri === 1 && xi === 1) || (ri === 4 && xi === 2),
        // 上層 (ri 大) 先離開
        leave: 0.15 + ((total - 1 - ri) / total) * 0.22 + rand() * 0.03,
      })
    })
  })
  return list
}
const INNER = makeInner()

function InnerBean({ b, progress }: { b: Inner; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [b.leave, b.leave + 0.03], [1, 0])
  const y = useTransform(progress, [b.leave - 0.02, b.leave + 0.03], [0, -(b.y - 30)])
  return (
    <motion.image
      href={b.logo ? logoBeanImages[b.img % logoBeanImages.length] : beanImages[b.img]}
      x={b.x - b.s / 2}
      y={b.y - b.s / 2}
      width={b.s}
      height={b.s}
      style={{ opacity, y }}
    />
  )
}

export default function BeanJar({ progress }: { progress: MotionValue<number> }) {
  const id = useId().replace(/:/g, '')
  const g = (n: string) => `${n}-${id}`

  // 瓶子：先輕晃 → 軟木塞彈開後微傾倒出 → 移到畫面正中、淡化成標語背景
  const rotate = useTransform(progress, [0.05, 0.08, 0.1, 0.12, 0.16, 0.3, 0.42], [0, -5, 5, -4, -12, -12, 0])
  // 瓶口在瓶高 13% 處對齊畫面中心；上移 37% 讓瓶身中心對齊畫面中心
  const y = useTransform(progress, [0.34, 0.6], ['0%', '-37%'])
  const scale = useTransform(progress, [0.34, 0.6], [1, 1.25])
  const opacity = useTransform(progress, [0.34, 0.58], [1, 0.3])
  const glow = useTransform(progress, [0.08, 0.16, 0.4], [0.35, 1, 0.45])

  // 軟木塞彈飛
  const corkY = useTransform(progress, [0.11, 0.24], ['0vh', '-46vh'])
  const corkX = useTransform(progress, [0.11, 0.24], ['0vw', '16vw'])
  const corkRot = useTransform(progress, [0.11, 0.24], [0, 260])
  const corkOpacity = useTransform(progress, [0.2, 0.26], [1, 0])

  return (
    <motion.div className="jar" style={{ y, scale, rotate, opacity }}>
      <motion.div className="jar__glow" style={{ opacity: glow }} />

      <svg viewBox="0 0 200 300" className="jar__svg" aria-hidden>
        <defs>
          <clipPath id={g('clip')}>
            <path d={BODY} />
          </clipPath>
          <linearGradient id={g('glass')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
            <stop offset="0.25" stopColor="#fff" stopOpacity="0.05" />
            <stop offset="0.75" stopColor="#fff" stopOpacity="0.04" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id={g('hl')} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={g('hlv')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.2" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.8" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={g('hlmask')}>
            <rect x="0" y="0" width="200" height="300" fill={`url(#${g('hlv')})`} />
          </mask>
        </defs>

        {/* 後側玻璃 */}
        <path d={BODY} fill={`url(#${g('glass')})`} />
        <ellipse cx="100" cy="286" rx="62" ry="7" fill="#fff" fillOpacity="0.06" />

        {/* 瓶內金豆 */}
        <g clipPath={`url(#${g('clip')})`}>
          {INNER.map((b, i) => (
            <InnerBean key={i} b={b} progress={progress} />
          ))}
        </g>

        {/* 前側玻璃：輪廓、反光、厚底 */}
        <path d={BODY} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
        <g mask={`url(#${g('hlmask')})`}>
          <rect x="40" y="98" width="12" height="176" rx="6" fill={`url(#${g('hl')})`} />
          <rect x="146" y="110" width="6" height="150" rx="3" fill={`url(#${g('hl')})`} opacity="0.6" />
        </g>
        <path
          d="M32 272 Q34 290 54 290 H146 Q166 290 168 272"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="5"
        />
        {/* 瓶頸與瓶口環 */}
        <rect x="38" y="34" width="124" height="22" rx="11" fill="#fff" fillOpacity="0.08" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
        <path d="M46 40 H154" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* 軟木塞 */}
      <motion.div
        className="jar__cork"
        style={{ x: corkX, y: corkY, rotate: corkRot, opacity: corkOpacity }}
      >
        <svg viewBox="0 0 92 60" aria-hidden>
          <defs>
            <linearGradient id={g('cork')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#7a4b26" />
              <stop offset="0.35" stopColor="#b07a4a" />
              <stop offset="0.65" stopColor="#a26c3e" />
              <stop offset="1" stopColor="#6b4020" />
            </linearGradient>
            <filter id={g('grain')}>
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
              <feColorMatrix values="0 0 0 0 0.25  0 0 0 0 0.13  0 0 0 0 0.05  0 0 0 0.9 -0.25" />
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>
          </defs>
          <path d="M4 6 Q4 2 10 2 H82 Q88 2 88 6 L84 56 Q84 58 80 58 H12 Q8 58 8 56 Z" fill={`url(#${g('cork')})`} />
          <path d="M4 6 Q4 2 10 2 H82 Q88 2 88 6 L84 56 Q84 58 80 58 H12 Q8 58 8 56 Z" filter={`url(#${g('grain')})`} />
          <ellipse cx="46" cy="4" rx="42" ry="3" fill="#c99260" opacity="0.8" />
        </svg>
      </motion.div>
    </motion.div>
  )
}
