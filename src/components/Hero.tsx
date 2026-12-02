import { useRef, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi2'
import logo from '../assets/img/logo.webp'
import { site } from '../config/site'
import { beanImages, logoBeanImages } from './beans'

type BeanSpec = {
  x: number // 位置 %
  y: number // 位置 %
  s: number // 尺寸 (vw 基準)
  depth: number // 0.2 ~ 1，越大越靠近鏡頭
  rot: number
  delay: number
  img: number
  logo?: boolean // 壓印 logo 的金豆
  mobileHide?: boolean
}

// 手工排列在畫面四周，避開中央文字
const BEANS: BeanSpec[] = [
  { x: 6, y: 18, s: 7, depth: 0.9, rot: -12, delay: 0.1, img: 0, logo: true },
  { x: 16, y: 62, s: 4.5, depth: 0.55, rot: -30, delay: 0.35, img: 2, mobileHide: true },
  { x: 4, y: 80, s: 9, depth: 1, rot: 60, delay: 0.55, img: 1 },
  { x: 25, y: 12, s: 2.8, depth: 0.3, rot: 0, delay: 0.75, img: 3, mobileHide: true },
  { x: 22, y: 86, s: 3.2, depth: 0.35, rot: 90, delay: 0.9, img: 0 },
  { x: 76, y: 10, s: 3.6, depth: 0.4, rot: -10, delay: 0.2, img: 3 },
  { x: 88, y: 26, s: 8, depth: 0.95, rot: 45, delay: 0.45, img: 0 },
  { x: 88, y: 68, s: 5, depth: 0.6, rot: -60, delay: 0.65, img: 2, mobileHide: true },
  { x: 92, y: 76, s: 3, depth: 0.3, rot: 15, delay: 0.85, img: 1, mobileHide: true },
  { x: 70, y: 84, s: 6.5, depth: 0.8, rot: 14, delay: 1.0, img: 1, logo: true },
  { x: 58, y: 92, s: 2.4, depth: 0.25, rot: 0, delay: 1.15, img: 0, mobileHide: true },
  { x: 36, y: 90, s: 4, depth: 0.5, rot: -45, delay: 1.25, img: 1 },
  { x: 64, y: 16, s: 2.2, depth: 0.2, rot: 30, delay: 1.3, img: 2, mobileHide: true },
]

function Bean({
  spec,
  scroll,
  mx,
  my,
}: {
  spec: BeanSpec
  scroll: MotionValue<number>
  mx: MotionValue<number>
  my: MotionValue<number>
}) {
  // 越靠近鏡頭的豆子，捲動視差與滑鼠位移越大
  const sy = useTransform(scroll, [0, 1], [0, -380 * spec.depth])
  const px = useTransform(mx, (v) => v * 28 * spec.depth)
  const py = useTransform(my, (v) => v * 28 * spec.depth)
  const y = useTransform([sy, py], ([a, b]: number[]) => a + b)
  const blur = spec.depth < 0.35 ? 1.4 : 0

  return (
    <motion.div
      className={`hero-bean ${spec.mobileHide ? 'hide-sm' : ''}`}
      style={{
        left: `${spec.x}%`,
        top: `${spec.y}%`,
        ['--s' as string]: spec.s,
        x: px,
        y,
        zIndex: Math.round(spec.depth * 10),
        filter: blur ? `blur(${blur}px)` : undefined,
      }}
    >
      <motion.img
        src={spec.logo ? logoBeanImages[spec.img % logoBeanImages.length] : beanImages[spec.img]}
        alt=""
        draggable={false}
        initial={{ y: '-110vh', rotate: spec.rot - 180, opacity: 0 }}
        animate={{ y: 0, rotate: spec.rot, opacity: 1 }}
        transition={{
          y: { type: 'spring', stiffness: 90, damping: 9, mass: 0.9, delay: spec.delay },
          rotate: { duration: 1.6, ease: 'easeOut', delay: spec.delay },
          opacity: { duration: 0.2, delay: spec.delay },
        }}
      />
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 })
  const my = useSpring(rawY, { stiffness: 60, damping: 18 })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section id="top" className="hero" ref={ref} onPointerMove={onMove}>
      <div className="hero__glow" aria-hidden />
      <div className="hero__beans" aria-hidden>
        {BEANS.map((b, i) => (
          <Bean key={i} spec={b} scroll={scrollYProgress} mx={mx} my={my} />
        ))}
      </div>

      <motion.div className="hero__content" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.img
          src={logo}
          alt={`${site.nameZh} Logo`}
          className="hero__logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.p
          className="eyebrow eyebrow--light"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Fine Gold &amp; Jewelry
        </motion.p>
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 24, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.24em' }}
          transition={{ delay: 0.45, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {site.nameZh}
        </motion.h1>
        <motion.p
          className="hero__slogan"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          {site.slogan}
        </motion.p>
        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <a href="#price" className="btn btn--gold">
            今日金價
          </a>
          <a href={site.socials.shopee} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            線上選購
          </a>
        </motion.div>
      </motion.div>

      <motion.a href="#price" className="hero__scroll" aria-label="向下捲動" style={{ opacity: contentOpacity }}>
        <span>SCROLL</span>
        <HiArrowDown />
      </motion.a>
    </section>
  )
}
