import { useMemo, useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { beanImages, seeded } from './beans'

type Particle = {
  tx: number // 終點 vw
  ty: number // 終點 vh
  size: number // vmin
  rot: number
  img: number
  start: number // 開始散開的捲動進度
  depth: number
}

function makeParticles(count: number): Particle[] {
  const rand = seeded(20261202)
  const list: Particle[] = []
  for (let i = 0; i < count; i++) {
    // 以黃金角分布，散得均勻又自然
    const angle = i * 2.39996 + rand() * 0.6
    const radius = 0.35 + Math.sqrt((i + 1) / count) * 0.65
    const depth = 0.35 + rand() * 0.65
    list.push({
      tx: Math.cos(angle) * radius * 46,
      ty: Math.sin(angle) * radius * 40,
      size: 2.4 + depth * 6.5 * (0.6 + rand() * 0.6),
      rot: (rand() - 0.5) * 540,
      img: i % beanImages.length,
      start: rand() * 0.12,
      depth,
    })
  }
  return list
}

function Particle({ p, progress }: { p: Particle; progress: MotionValue<number> }) {
  const range = [p.start, 0.55 + p.start * 0.5]
  const x = useTransform(progress, range, ['0vw', `${p.tx}vw`])
  // 先往上彈起再落下：拋物線感
  const y = useTransform(
    progress,
    [range[0], (range[0] + range[1]) / 2, range[1], 1],
    ['0vh', `${p.ty * 0.5 - 12 * p.depth}vh`, `${p.ty}vh`, `${p.ty + 6 * p.depth}vh`],
  )
  const rotate = useTransform(progress, range, [0, p.rot])
  const scale = useTransform(progress, [p.start, range[1]], [0.35, 1])
  const opacity = useTransform(progress, [0, 0.05], [0.6, 1])

  return (
    <motion.img
      src={beanImages[p.img]}
      alt=""
      draggable={false}
      className="scatter__bean"
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        ['--size' as string]: p.size,
        zIndex: Math.round(p.depth * 10),
        filter: p.depth < 0.5 ? 'blur(1.2px) brightness(0.9)' : undefined,
      }}
    />
  )
}

export default function BeanScatter() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const particles = useMemo(() => makeParticles(26), [])

  const titleOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1])
  const titleScale = useTransform(scrollYProgress, [0.35, 0.65], [0.85, 1])
  const introOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0])
  const ringScale = useTransform(scrollYProgress, [0, 0.6], [0.2, 1.6])
  const ringOpacity = useTransform(scrollYProgress, [0, 0.1, 0.6], [0, 0.7, 0])

  return (
    <section className="scatter" ref={ref} aria-label="金豆散落">
      <div className="scatter__sticky">
        <motion.div className="scatter__ring" style={{ scale: ringScale, opacity: ringOpacity }} />
        <div className="scatter__stage" aria-hidden>
          {particles.map((p, i) => (
            <Particle key={i} p={p} progress={scrollYProgress} />
          ))}
        </div>

        <motion.p className="scatter__intro" style={{ opacity: introOpacity }}>
          繼續向下滑動
        </motion.p>

        <motion.div className="scatter__text" style={{ opacity: titleOpacity, scale: titleScale }}>
          <p className="eyebrow eyebrow--light">Golden Beans</p>
          <h2>
            顆顆飽滿
            <br />
            粒粒是福
          </h2>
          <p className="scatter__sub">
            <span>小金豆・存金好入門　</span>
            <span>從一顆開始，累積滿滿的幸福</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
