import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config: proxies all /api/* requests to the Frappe Cloud instance.
// This avoids CORS issues during development — the browser talks to localhost,
// and Vite forwards the request to axessio.de on the server side.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '^/(api|assets|files|app|login|pages|builder_assets|socket.io)': {
        target: 'https://axessio.de',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
