import { useEffect, useState } from 'react'
import { defaultGoldPrice, type GoldPrice } from '../config/site'

const remoteUrl = import.meta.env.VITE_GOLD_PRICE_URL as string | undefined

function isGoldPrice(v: unknown): v is GoldPrice {
  if (!v || typeof v !== 'object') return false
  const o = v as Record<string, unknown>
  return typeof o.sell === 'number' && typeof o.buy === 'number' && typeof o.updatedAt === 'string'
}

/** 取得金價：有設定 VITE_GOLD_PRICE_URL 就抓遠端，否則用設定檔數值 */
export function useGoldPrice() {
  const [price, setPrice] = useState<GoldPrice>(defaultGoldPrice)
  const [loading, setLoading] = useState(Boolean(remoteUrl))

  useEffect(() => {
    if (!remoteUrl) return
    const ctrl = new AbortController()
    fetch(remoteUrl, { signal: ctrl.signal, cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: unknown) => {
        if (isGoldPrice(data)) setPrice(data)
      })
      .catch(() => {
        /* 失敗時保留預設金價 */
      })
      .finally(() => setLoading(false))
    return () => ctrl.abort()
  }, [])

  return { price, loading }
}
