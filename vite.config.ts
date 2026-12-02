import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'github-pages-fallback',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        const indexHtml = bundle['index.html']
        if (!indexHtml || indexHtml.type !== 'asset') {
          this.error('Missing index.html for the GitHub Pages fallback')
        }

        // GitHub Pages serves this entry for direct requests to history routes.
        this.emitFile({
          type: 'asset',
          fileName: '404.html',
          source: indexHtml.source,
        })
      },
    },
  ],
  base: '/',
})
