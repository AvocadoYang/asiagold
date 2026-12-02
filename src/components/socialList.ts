import { FaFacebookF, FaInstagram } from 'react-icons/fa6'
import { SiShopee } from 'react-icons/si'
import { site } from '../config/site'

export const socialList = [
  { key: 'facebook', label: 'Facebook', icon: FaFacebookF, href: site.socials.facebook },
  { key: 'instagram', label: 'Instagram', icon: FaInstagram, href: site.socials.instagram },
  { key: 'shopee', label: '蝦皮商城', icon: SiShopee, href: site.socials.shopee },
] as const
