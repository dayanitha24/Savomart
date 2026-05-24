import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
<<<<<<< HEAD
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      }
=======
      '/api': 'http://localhost:8000'
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
    }
  }
})
