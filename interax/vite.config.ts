import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // Allows using Vitest globals (like describe, it, expect) without explicit imports
    environment: 'jsdom', // Specifies the testing environment
    setupFiles: './src/setupTests.js', // Path to your test setup file (optional, but recommended)
  },
})
