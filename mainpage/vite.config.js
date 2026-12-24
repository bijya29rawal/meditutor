import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on 0.0.0.0 so the Arena live preview can reach it
    port: 5173,
    allowedHosts: true, // allow the *.e2b.app preview host
  },
})
