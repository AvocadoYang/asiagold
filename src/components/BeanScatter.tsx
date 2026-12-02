import { useMemo, useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { beanImages, logoBeanImages, seeded } from './beans'
import BeanJar from './BeanJar'

type Particle = {
  tx: number // 終點 vw
  ty: number // 終點 vh
  size: number // vmin
  rot: number
  img: number
  start: number // 從瓶口噴出的捲動進度
  depth: number
  logo: boolean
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
      start: 0.13 + rand() * 0.14,
      depth,
      // 前景較大的豆子中，零星藏幾顆亞洲 logo
      logo: depth > 0.6 && i % 6 === 1,
    })
  }
  return list
}

function Particle({ p, progress }: { p: Particle; progress: MotionValue<number> }) {
  const range = [p.start, p.start + 0.3]
  const x = useTransform(progress, range, ['0vw', `${p.tx}vw`])
  // 從瓶口往上噴出再落下：拋物線感
  const y = useTransform(
    progress,
    [range[0], range[0] + 0.1, range[1], 1],
    ['0vh', `${p.ty * 0.3 - (14 + 10 * p.depth)}vh`, `${p.ty}vh`, `${p.ty + 6 * p.depth}vh`],
  )
  const rotate = useTransform(progress, range, [0, p.rot])
  const scale = useTransform(progress, [p.start, p.start + 0.12], [0.3, 1])
  // 噴出前藏在瓶子裡
  const opacity = useTransform(progress, [p.start, p.start + 0.015], [0, 1])

  return (
    <motion.img
      src={p.logo ? logoBeanImages[p.img % logoBeanImages.length] : beanImages[p.img]}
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
  const introOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])
  // 軟木塞彈開瞬間的光圈
  const ringScale = useTransform(scrollYProgress, [0.11, 0.5], [0.1, 1.8])
  const ringOpacity = useTransform(scrollYProgress, [0.11, 0.15, 0.5], [0, 0.8, 0])

  return (
    <section className="scatter" ref={ref} aria-label="金豆散落">
      <div className="scatter__sticky">
        <motion.div className="scatter__ring" style={{ scale: ringScale, opacity: ringOpacity }} />
        <div className="scatter__stage" aria-hidden>
          <BeanJar progress={scrollYProgress} />
          {particles.map((p, i) => (
            <Particle key={i} p={p} progress={scrollYProgress} />
          ))}
        </div>

        <motion.p className="scatter__intro" style={{ opacity: introOpacity }}>
          <strong>一瓶小金豆，存起一份福氣</strong>
          <span>繼續向下滑動，打開瓶子</span>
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
            <span>從一顆開始，一點一滴存滿一整瓶幸福</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
