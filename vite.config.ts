import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/tesla-portfolio-reconstruction/' : '/',
  plugins: [react()],
  build: { rollupOptions: { input: 'index.src.html' } },
})
