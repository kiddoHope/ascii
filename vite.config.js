import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        bouquet: fileURLToPath(new URL('./for_my_beloved.html', import.meta.url)),
      },
    },
  },
})
