import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  server: { host: '127.0.0.1', port: 5173 },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/')) return 'vendor'
          if (/\/src\/data\/skb-(pack|polhut|peradilan|tahanan|imigrasi|auditor|perawat|pengadaan-questions)\.ts$/.test(id)) {
            return 'skb-content'
          }
        },
      },
    },
  },
})
