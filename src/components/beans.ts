import bean1 from '../assets/img/bean-1.png'
import bean2 from '../assets/img/bean-2.png'
import bean3 from '../assets/img/bean-3.png'
import bean4 from '../assets/img/bean-4.png'

export const beanImages = [bean1, bean2, bean3, bean4]

/** 簡單的可重現亂數，讓每次載入的散落位置一致 */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
