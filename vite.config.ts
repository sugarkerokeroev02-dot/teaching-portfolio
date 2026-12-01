import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages: change this to '/YOUR-REPOSITORY-NAME/' before deployment.
  // If deploying to username.github.io, keep '/'.
  base: '/teaching-portfolio/',
})