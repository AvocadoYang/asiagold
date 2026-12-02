# 亞洲珠寶銀樓 品牌網站

Vite + React + TypeScript，使用 antd、framer-motion、react-icons。

```bash
npm install
npm run dev      # 開發
npm run build    # 輸出到 dist/
npm run preview  # 預覽 build 結果
```

## 要修改內容時

- **店家資訊、社群連結、預設金價**：`src/config/site.ts`（標 `TODO` 的都是佔位資料）
- **即時金價**：設定環境變數 `VITE_GOLD_PRICE_URL`（例如寫在 `.env`），指向回傳
  `{ "sell": 13580, "buy": 12150, "updatedAt": "2026-12-02T10:00:00+08:00" }` 的 JSON（單位：每錢）。
  抓取失敗會自動退回設定檔中的數值。
- **圖片**：`src/assets/img/`（金豆已裁成 4 顆透明圓形圖，用於散落動畫）
- **樣式**：`src/index.css`，色彩變數在最上方 `:root`

## 版面

Header（手機版抽屜選單）→ 首屏金豆掉落 + 視差 → 今日金價（錢／公克／兩切換）→ 跑馬燈
→ 金豆散落（捲動驅動）→ 招財金元寶 → 服務項目 → 社群與蝦皮 → 門市資訊 → Footer
