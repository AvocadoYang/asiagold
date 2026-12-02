import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// 首屏圖片（logo、金豆）在 HTML 裡預載，讓它們和 JS 同時下載，
// 不必等 JS 下載、執行完才開始載入圖片
function preloadHeroImages(): Plugin {
  let base = '/'
  return {
    name: 'preload-hero-images',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return
        return Object.keys(ctx.bundle)
          .filter((f) => /\/(logo|bean-[\w-]+)-[\w-]+\.webp$/.test(f))
          .map((f) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'image', href: base + f, fetchpriority: 'high' },
            injectTo: 'head' as const,
          }))
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadHeroImages()],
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
