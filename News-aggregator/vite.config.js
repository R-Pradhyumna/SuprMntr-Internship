import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        // Handle cases where the Express server is restarting (ECONNREFUSED).
        // Without this, Vite throws a raw Node error; with it we return a
        // proper 503 JSON so the frontend's error UI shows instead of crashing.
        configure: (proxy) => {
          proxy.on('error', (err, _req, res) => {
            console.warn('[vite proxy] backend unavailable:', err.code)
            if (res.writeHead) {
              res.writeHead(503, { 'Content-Type': 'application/json' })
              res.end(JSON.stringify({
                error: 'Backend server is starting up — please wait a moment and refresh.',
              }))
            }
          })
        },
      },
    },
  },
})
