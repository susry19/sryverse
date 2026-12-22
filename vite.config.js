import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      /* skillmatch.html aynı uygulamayı yükler; ayrı olmasının sebebi, JS çalıştırmayan
         arama ve paylaşım botlarının sayfaya özel başlık ve görseli görebilmesidir. */
      input: { main: 'index.html', skillmatch: 'skillmatch.html' },
    },
  },
})
