/// <reference types="vitest" />
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { resolve } from 'path'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@api': resolve(fileURLToPath(new URL('./src/api', import.meta.url))),
      '@shared': resolve(
        fileURLToPath(new URL('./src/shared', import.meta.url))
      ),
      '@pages': resolve(fileURLToPath(new URL('./src/pages', import.meta.url))),
      '@stores': resolve(
        fileURLToPath(new URL('./src/stores', import.meta.url))
      ),
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName: '[name]__[local]___[hash:base64:5]',
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/shared/test/setup.ts'],
    css: true,
  },
})
