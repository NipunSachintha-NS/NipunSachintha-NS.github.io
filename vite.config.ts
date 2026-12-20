import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// This repo is a GitHub Pages *user* site (NipunSachintha-NS.github.io),
// so the site is served from the domain root and `base` stays '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
