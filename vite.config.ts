import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { basePath } from './src/base.js'

// https://vite.dev/config/
export default defineConfig({
  base: basePath + '/',
  devtools: false,
  plugins: [react(), tailwindcss()],
})
