import { ConfigProvider, FloatButton } from 'antd'
import zhTW from 'antd/locale/zh_TW'
import { MotionConfig } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import PriceBoard from './components/PriceBoard'
import Marquee from './components/Marquee'
import BeanScatter from './components/BeanScatter'
import Collection from './components/Collection'
import Services from './components/Services'
import SocialSection from './components/SocialSection'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <ConfigProvider
      locale={zhTW}
      theme={{
        token: {
          colorPrimary: '#1e2a78',
          colorLink: '#1e2a78',
          borderRadius: 999,
          fontFamily: 'var(--font-sans)',
        },
        components: {
          Segmented: {
            itemSelectedBg: '#1e2a78',
            itemSelectedColor: '#f6e3ad',
            trackBg: 'rgba(30, 42, 120, 0.06)',
          },
        },
      }}
    >
      <MotionConfig reducedMotion="user">
        <Header />
        <main>
          <Hero />
          <PriceBoard />
          <Marquee />
          <BeanScatter />
          <Collection />
          <Services />
          <SocialSection />
          <Contact />
        </main>
        <Footer />
        <FloatButton.BackTop type="primary" visibilityHeight={600} />
      </MotionConfig>
    </ConfigProvider>
  )
}
