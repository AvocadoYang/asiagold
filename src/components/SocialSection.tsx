import { motion } from 'framer-motion'
import { HiArrowUpRight } from 'react-icons/hi2'
import { socialList } from './socialList'
import Reveal from './Reveal'

const copy: Record<string, { title: string; desc: string }> = {
  facebook: { title: '追蹤粉絲專頁', desc: '最新金價、新品與門市活動' },
  instagram: { title: '金飾穿搭靈感', desc: '每日上新・實拍美照分享' },
  shopee: { title: '蝦皮官方賣場', desc: '線上下單・安心配送到府' },
}

export default function SocialSection() {
  return (
    <section id="social" className="section social-sec">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--light">Follow Us</p>
          <h2 className="section-title section-title--light">社群與線上商城</h2>
          <p className="section-desc section-desc--light">不在門市，也能隨時與亞洲珠寶銀樓相遇</p>
        </Reveal>

        <div className="social-sec__grid">
          {socialList.map(({ key, label, icon: Icon, href }, i) => (
            <motion.a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`social-card social-card--${key}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="social-card__icon">
                <Icon />
              </span>
              <span className="social-card__body">
                <small>{label}</small>
                <strong>{copy[key].title}</strong>
                <span>{copy[key].desc}</span>
              </span>
              <HiArrowUpRight className="social-card__arrow" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
