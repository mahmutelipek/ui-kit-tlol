import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5173, open: true },
  build: {
    // The docs site holds every page, example and translation in one file (about 820 kB). Only the docs site loads it; projects that use the kit get single files from the registry.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Big libraries get their own files, so they are cached apart from the app code and one change does not reload everything.
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('recharts') || id.includes('/d3-') || id.includes('victory-vendor')) return 'charts'
          if (id.includes('@tanstack')) return 'table'
          if (id.includes('radix-ui') || id.includes('@radix-ui') || id.includes('vaul')) return 'radix'
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'react'
          return undefined
        },
      },
    },
  },
})
