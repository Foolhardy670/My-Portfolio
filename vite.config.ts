import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // CSS is shipped unminified on purpose. Both available minifiers
    // (Lightning CSS and esbuild) rewrite rgba() as 8-digit hex, which rounds
    // every alpha to the nearest 1/255: 0.018 becomes 0.0196, 0.045 becomes
    // 0.0431. The design's values must reach the browser exactly as written.
    // The cost is roughly 1 to 2 kB over the wire after compression.
    cssMinify: false,
  },
  preview: { port: 4173, strictPort: true },
})
