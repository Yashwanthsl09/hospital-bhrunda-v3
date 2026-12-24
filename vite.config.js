import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwind()],
  // db.json changes on every save, so it must not refresh the page
  server: { watch: { ignored: ['**/db.json'] } },
})
