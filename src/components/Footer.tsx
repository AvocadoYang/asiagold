import logo from '../assets/img/logo.webp'
import { navItems, site } from '../config/site'
import SocialLinks from './SocialLinks'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src={logo} alt={site.nameZh} />
          <div>
            <strong>{site.nameZh}</strong>
            <span>{site.nameEn}</span>
          </div>
        </div>
        <nav className="footer__nav" aria-label="頁尾選單">
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <SocialLinks />
      </div>
      <div className="container footer__bottom">
        <span>© {year} {site.nameZh} All Rights Reserved.</span>
        <span>{site.slogan}</span>
      </div>
    </footer>
  )
}
