import { HiOutlineMapPin, HiOutlinePhone, HiOutlineClock } from 'react-icons/hi2'
import { site } from '../config/site'
import Reveal from './Reveal'
import { logoBeanImages } from './beans'

export default function Contact() {
  const { address, phone, hours, mapUrl } = site.contact
  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <Reveal>
          <p className="eyebrow">Visit Us</p>
          <h2 className="section-title section-title--left">門市資訊</h2>
          <p className="contact__lead">
            歡迎蒞臨門市，專人為您介紹金飾款式、說明當日牌價，
            也提供金飾清洗與估價服務。
          </p>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn--navy">
            Google 地圖導航
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="contact__list">
            <li>
              <HiOutlineMapPin />
              <div>
                <small>地址</small>
                <span>{address}</span>
              </div>
            </li>
            <li>
              <HiOutlinePhone />
              <div>
                <small>電話</small>
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
              </div>
            </li>
            <li>
              <HiOutlineClock />
              <div>
                <small>營業時間</small>
                {hours.map((h) => (
                  <span key={h.label} className="contact__hour">
                    <em>{h.label}</em>
                    {h.value}
                  </span>
                ))}
              </div>
            </li>
          </ul>
          <img src={logoBeanImages[0]} alt="" aria-hidden className="contact__bean" />
        </Reveal>
      </div>
    </section>
  )
}
