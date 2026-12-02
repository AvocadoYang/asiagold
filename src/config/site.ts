/**
 * 網站內容設定檔 —— 店家資訊、社群連結、金價都集中在這裡修改。
 * 標記 TODO 的欄位是暫時的佔位內容，請替換成實際資料。
 */

export const site = {
  nameZh: '亞洲珠寶銀樓',
  nameEn: 'ASIA JEWELRY',
  slogan: '以金為誓・以心相傳',
  intro:
    '從一枚金飾到一份傳家的心意，亞洲珠寶銀樓以純金工藝與誠信價格，陪伴每一個值得紀念的時刻。',

  contact: {
    address: '40044 臺中市中區光復里成功路 242 號',
    phone: '04-2226-7588',
    hours: [
      { label: '週一至週六', value: '10:10 – 20:00' },
      { label: '週日', value: '11:30 – 18:00' },
    ],
    // Google 地圖：以店名 + 地址搜尋，確保定位到門市
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('亞洲珠寶銀樓 臺中市中區成功路242號'),
  },

  // TODO: 換成實際粉專 / 帳號 / 賣場網址
  socials: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    shopee: 'https://shopee.tw/',
  },
} as const

export type GoldPrice = {
  /** 本店賣出（顧客購買）每錢價格，新台幣 */
  sell: number
  /** 本店買進（顧客賣回）每錢價格，新台幣 */
  buy: number
  /** 更新時間，ISO 字串 */
  updatedAt: string
}

/**
 * 預設金價（每「錢」）。
 * 若設定環境變數 VITE_GOLD_PRICE_URL，網站會改從該網址抓取 JSON：
 *   { "sell": 13500, "buy": 12100, "updatedAt": "2026-12-02T10:00:00+08:00" }
 * 抓取失敗時會退回使用這裡的數值。
 */
// TODO: 換成實際牌價
export const defaultGoldPrice: GoldPrice = {
  sell: 13_580,
  buy: 12_150,
  updatedAt: '2026-12-02T10:00:00+08:00',
}

/** 單位換算：1 兩 = 10 錢 = 37.5 公克 */
export const priceUnits = [
  { key: 'qian', label: '每錢', factor: 1, note: '3.75 公克' },
  { key: 'gram', label: '每公克', factor: 1 / 3.75, note: '1 公克' },
  { key: 'liang', label: '每兩', factor: 10, note: '37.5 公克' },
] as const

export type PriceUnitKey = (typeof priceUnits)[number]['key']

export const navItems = [
  { id: 'price', label: '今日金價' },
  { id: 'collection', label: '品牌精選' },
  { id: 'services', label: '服務項目' },
  { id: 'social', label: '社群商城' },
  { id: 'contact', label: '門市資訊' },
] as const
