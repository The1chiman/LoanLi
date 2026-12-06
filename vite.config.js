import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `npm run build` makes the user app. `npm run build:admin` makes the admin panel
// into its own folder, so neither site ships the other's pages.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  build: mode === 'admin' ? { outDir: 'dist-admin', rollupOptions: { input: 'admin.html' } } : {},
}))
