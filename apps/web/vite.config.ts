import { defineConfig } from 'vite'
import tsConfigPaths from 'vite-tsconfig-paths'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      '@shared-schemas': path.resolve(__dirname, '../../packages/shared-schemas'),
      '@shared-types': path.resolve(__dirname, '../../packages/shared-types'),
      '@calc-engine': path.resolve(__dirname, '../../packages/calc-engine/src'),
    },
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart(),
    // react's vite plugin must come after start's vite plugin
    viteReact(),
  ],
})

