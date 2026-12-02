import { useEffect, useState } from 'react'
import { Drawer } from 'antd'
import { motion, useScroll, useSpring } from 'framer-motion'
import { HiMiniBars3, HiMiniXMark } from 'react-icons/hi2'
import logo from '../assets/img/logo.webp'
import { navItems, site } from '../config/site'
import SocialLinks from './SocialLinks'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-solid' : ''}`}>
      <motion.div className="header__progress" style={{ scaleX: progress }} />
      <div className="container header__inner">
        <a href="#top" className="brand" aria-label={site.nameZh}>
          <img src={logo} alt="" className="brand__logo" />
          <span className="brand__text">
            <span className="brand__zh">{site.nameZh}</span>
            <span className="brand__en">{site.nameEn}</span>
          </span>
        </a>

        <nav className="nav" aria-label="主選單">
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="nav__link">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header__social">
          <SocialLinks size="sm" />
        </div>

        <button className="menu-btn" aria-label="開啟選單" onClick={() => setOpen(true)}>
          <HiMiniBars3 />
        </button>
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="right"
        closable={false}
        rootClassName="mobile-drawer"
        styles={{ body: { padding: 0 } }}
      >
        <div className="drawer">
          <div className="drawer__top">
            <img src={logo} alt={site.nameZh} className="drawer__logo" />
            <button className="menu-btn" aria-label="關閉選單" onClick={() => setOpen(false)}>
              <HiMiniXMark />
            </button>
          </div>
          <nav className="drawer__nav">
            {navItems.map((n, i) => (
              <motion.a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 24 }}
                animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
                transition={{ delay: open ? 0.08 + i * 0.05 : 0 }}
              >
                <span className="drawer__num">0{i + 1}</span>
                {n.label}
              </motion.a>
            ))}
          </nav>
          <div className="drawer__foot">
            <SocialLinks />
          </div>
        </div>
      </Drawer>
    </header>
  )
}
