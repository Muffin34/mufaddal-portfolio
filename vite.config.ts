import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Keep the old app.html entry working for existing bookmarks.
  build: {
    rollupOptions: { input: ['index.html', 'app.html'] },
  },
})
