import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import { HOME_TITLE, SITE_URL, pages } from './src/router/pages'

// できあがった index.html から、画面ごとの HTML（nanikiru.html など）を作る。
// nanikiru/index.html にしないのは、/nanikiru が末尾に / の付くアドレスへ転送されるのを避けるため。
const pageHtml = (): Plugin => ({
  name: 'page-html',
  apply: 'build',
  enforce: 'post',
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('index.html がない')
      const home = String(index.source)
      const homeDescription = /name="description"\s+content="([^"]+)"/.exec(home)?.[1]
      if (!homeDescription) throw new Error('index.html に説明がない')
      const replace = (html: string, from: string, to: string): string => {
        if (!html.includes(from)) throw new Error(`index.html に「${from}」がない`)
        return html.replaceAll(from, to)
      }
      const canonical = (html: string, url: string): string =>
        replace(html, '</title>', `</title>\n    <link rel="canonical" href="${url}" />`)

      for (const { name, title, description } of pages) {
        const url = `${SITE_URL}/${name}`
        let html = replace(home, `<title>${HOME_TITLE}</title>`, `<title>${title}</title>`)
        // 共有したときの題は、HTML の題と 2 の字（全角と半角）が違う
        html = replace(html, HOME_TITLE.replace('２', '2'), title)
        html = replace(html, homeDescription, description)
        html = replace(html, `content="${SITE_URL}/"`, `content="${url}"`)
        this.emitFile({ type: 'asset', fileName: `${name}.html`, source: canonical(html, url) })
      }
      index.source = canonical(home, `${SITE_URL}/`)
    },
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    pageHtml(),
    ...(VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true,
      },
      includeAssets: ['favicon.ico'],
      manifest: {
        name: 'めんちんどーじょー2 | チンイツ・牌理練習アプリ',
        short_name: 'めんちんどーじょー2',
        description: '自分のペースでチンイツと牌理を練習できるWebアプリ"',
        theme_color: '#d1fae5',
        background_color: '#D1FAE5',
        icons: [
          {
            src: 'logo192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'logo512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
        lang: 'ja',
        start_url: '/',
        display: 'standalone',
        scope: '/',
      },
    }) as any),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    dedupe: ['vue'],
  },
  define: {
    'import.meta.vitest': 'undefined',
  },
})
