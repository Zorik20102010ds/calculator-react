import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/calculator-react/' : '/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
