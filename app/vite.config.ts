import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  esbuild: {
    target: 'es2020',
  },
})
