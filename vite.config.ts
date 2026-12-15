import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at /nibras-school/ on GitHub Pages and at a root domain.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'gallery/index.html', 'about/index.html', 'admissions/index.html', 'contact/index.html', 'curriculum/index.html', 'careers/index.html'] } },
})
