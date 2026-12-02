import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 網址為 https://avocadoyang.github.io/asiagold/，需設定子路徑
  base: process.env.GITHUB_PAGES ? '/asiagold/' : '/',
  server: {
    // 允許透過 ngrok 網址存取 dev server（開頭的 . 代表包含所有子網域）
    allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app', '.ngrok.io'],
  },
  preview: {
    allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app', '.ngrok.io'],
  },
})
