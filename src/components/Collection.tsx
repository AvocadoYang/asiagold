import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ingots from '../assets/img/ingots.webp'
import ingotFeature from '../assets/img/ingot-feature.webp'
import { site } from '../config/site'
import Reveal from './Reveal'

const highlights = [
  { k: '9999', v: '足金純度' },
  { k: '福', v: '招財納福' },
  { k: '禮', v: '彌月・婚嫁' },
]

export default function Collection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.25, 1.08])
  const floatY = useTransform(scrollYProgress, [0, 1], [120, -120])
  const vertY = useTransform(scrollYProgress, [0, 1], [80, -80])

  return (
    <section id="collection" className="section collection" ref={ref}>
      <div className="container collection__grid">
        <div className="collection__visual">
          <div className="arch">
            <motion.img
              src={ingots}
              alt="亞洲珠寶銀樓 純金元寶"
              style={{ y: imgY, scale: imgScale }}
              loading="lazy"
            />
          </div>
          <motion.div className="collection__float" style={{ y: floatY }}>
            <img src={ingotFeature} alt="吉祥如意金元寶特寫" loading="lazy" />
          </motion.div>
          <motion.div className="collection__vertical" style={{ y: vertY }} aria-hidden>
            吉祥如意
          </motion.div>
        </div>

        <div className="collection__text">
          <Reveal>
            <p className="eyebrow">Signature Collection</p>
            <h2 className="section-title section-title--left">
              招財金元寶
              <span className="section-title__sub">Golden Ingots</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="collection__lead">
              以傳統元寶為形，回紋飾邊、手工刻劃「福」字與「吉祥如意」。
              小巧可掌握，是送禮、收藏與存金的雅緻選擇。
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="collection__stats">
              {highlights.map((h) => (
                <li key={h.v}>
                  <span className="collection__stat-k">{h.k}</span>
                  <span className="collection__stat-v">{h.v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="collection__actions">
              <a href={site.socials.shopee} target="_blank" rel="noopener noreferrer" className="btn btn--navy">
                前往蝦皮選購
              </a>
              <a href="#contact" className="btn btn--line">
                門市賞玩
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
