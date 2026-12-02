import bean1 from '../assets/img/bean-1.webp'
import bean2 from '../assets/img/bean-2.webp'
import bean3 from '../assets/img/bean-3.webp'
import bean4 from '../assets/img/bean-4.webp'
import beanLogo1 from '../assets/img/bean-logo-1.webp'
import beanLogo2 from '../assets/img/bean-logo-2.webp'

export const beanImages = [bean1, bean2, bean3, bean4]

/** 壓印亞洲 logo 的金豆，零星混在一般金豆裡當作小彩蛋 */
export const logoBeanImages = [beanLogo1, beanLogo2]

/** 簡單的可重現亂數，讓每次載入的散落位置一致 */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
