import { useEffect, useRef, useState } from 'react'
import { Segmented, Skeleton } from 'antd'
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { HiArrowTrendingUp, HiArrowTrendingDown } from 'react-icons/hi2'
import { priceUnits, type PriceUnitKey } from '../config/site'
import { useGoldPrice } from '../hooks/useGoldPrice'
import Reveal from './Reveal'
import GoldBar from './GoldBar'

const fmt = new Intl.NumberFormat('zh-TW', { maximumFractionDigits: 0 })

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const shown = useRef(0)

  useEffect(() => {
    if (!inView || !ref.current) return
    const el = ref.current
    const controls = animate(shown.current, value, {
      duration: shown.current === 0 ? 1.6 : 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        shown.current = v
        el.textContent = fmt.format(v)
      },
    })
    return () => controls.stop()
  }, [inView, value])

  return <span ref={ref}>0</span>
}

function formatTime(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString('zh-TW', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export default function PriceBoard() {
  const { price, loading } = useGoldPrice()
  const [unit, setUnit] = useState<PriceUnitKey>('qian')
  const u = priceUnits.find((p) => p.key === unit)!

  // 金條隨捲動產生視差與些微旋轉
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const [isSmall, setIsSmall] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const on = () => setIsSmall(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const k = isSmall ? 0.25 : 1
  const barAY = useTransform(scrollYProgress, [0, 1], [90 * k, -90 * k])
  const barARot = useTransform(scrollYProgress, [0, 1], [4, 18])
  const barBY = useTransform(scrollYProgress, [0, 1], [-40 * k, 60 * k])
  const barBRot = useTransform(scrollYProgress, [0, 1], [-8, -24])

  const rows = [
    {
      key: 'sell',
      title: '本店賣出',
      sub: '顧客購買價',
      icon: <HiArrowTrendingUp />,
      value: price.sell * u.factor,
    },
    {
      key: 'buy',
      title: '本店買進',
      sub: '顧客賣回價',
      icon: <HiArrowTrendingDown />,
      value: price.buy * u.factor,
    },
  ]

  return (
    <section id="price" className="section price" ref={sectionRef}>
      <motion.div className="price__bar price__bar--a" style={{ y: barAY, rotate: barARot }} aria-hidden>
        <GoldBar className="price__bar-svg" weight="1 兩" />
      </motion.div>
      <motion.div className="price__bar price__bar--b" style={{ y: barBY, rotate: barBRot }} aria-hidden>
        <GoldBar className="price__bar-svg" weight="1 錢" />
      </motion.div>

      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Today&apos;s Gold Price</p>
          <h2 className="section-title">今日金價</h2>
          <p className="section-desc">黃金 9999・公開透明，每日更新牌價</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="price-card">
            <div className="price-card__top">
              <div>
                <span className="price-card__badge">GOLD 9999</span>
                <span className="price-card__time">
                  更新時間　{formatTime(price.updatedAt)}
                </span>
              </div>
              <Segmented
                value={unit}
                onChange={(v) => setUnit(v as PriceUnitKey)}
                options={priceUnits.map((p) => ({ label: p.label, value: p.key }))}
                className="price-card__unit"
                block
              />
            </div>

            <div className="price-card__grid">
              {rows.map((r) => (
                <div key={r.key} className={`price-cell price-cell--${r.key}`}>
                  <div className="price-cell__label">
                    <span className="price-cell__icon">{r.icon}</span>
                    <span>
                      <strong>{r.title}</strong>
                      <small>{r.sub}</small>
                    </span>
                  </div>
                  {loading ? (
                    <Skeleton.Input active size="large" />
                  ) : (
                    <div className="price-cell__value">
                      <span className="price-cell__currency">NT$</span>
                      <CountUp value={r.value} />
                    </div>
                  )}
                  <div className="price-cell__unit">
                    {u.label}（{u.note}）
                  </div>
                </div>
              ))}
            </div>

            <p className="price-card__note">
              ※ 牌價僅供參考，實際交易價格以門市當日公告為準。1 兩 = 10 錢 = 37.5 公克。
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
