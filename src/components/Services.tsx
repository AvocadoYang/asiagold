import { motion } from 'framer-motion'
import { GiDiamondRing, GiGoldBar, GiCutDiamond, GiRecycle } from 'react-icons/gi'
import Reveal from './Reveal'

const services = [
  {
    icon: GiGoldBar,
    title: '黃金金飾',
    en: 'Gold',
    desc: '金條、金元寶、金豆與各式 9999 純金飾品，送禮自用兩相宜。',
  },
  {
    icon: GiCutDiamond,
    title: '鑽石珠寶',
    en: 'Diamond',
    desc: '精選裸鑽與鑲嵌設計，為求婚、紀念日留下閃耀時刻。',
  },
  {
    icon: GiDiamondRing,
    title: '婚嫁訂製',
    en: 'Bespoke',
    desc: '對戒、套鍊、龍鳳鐲，依需求量身打造專屬的婚嫁金飾。',
  },
  {
    icon: GiRecycle,
    title: '金飾回收',
    en: 'Buy Back',
    desc: '依當日牌價公開秤重估價，流程透明、現場安心交易。',
  },
]

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our Services</p>
          <h2 className="section-title">服務項目</h2>
          <p className="section-desc">從挑選、訂製到回收，一家店就能安心完成</p>
        </Reveal>

        <div className="services__grid">
          {services.map(({ icon: Icon, title, en, desc }, i) => (
            <motion.article
              key={title}
              className="service-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="service-card__num">0{i + 1}</span>
              <span className="service-card__icon">
                <Icon />
              </span>
              <h3>
                {title}
                <small>{en}</small>
              </h3>
              <p>{desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
