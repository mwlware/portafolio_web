import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext' // Habilita soporte para top-level await
  },
  optimizeDeps: {
    esbuildOptions: {
      target: 'esnext' // Asegura que esbuild también use esnext
    }
  }
})
