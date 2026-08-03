import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  // Production (GitHub Pages) is served from /deca-dunlap/ since there's no
  // custom domain yet; local dev stays at root. Switch to a flat '/' if a
  // custom domain + CNAME is added later.
  base: process.env.NODE_ENV === 'production' ? '/deca-dunlap/' : '/',
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
