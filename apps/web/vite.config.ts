import { defineConfig } from 'vite'
import tsConfigPaths from 'vite-tsconfig-paths'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import path from 'path'
import { loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '')
  
  // Merge loaded env vars with process.env for server-side access
  Object.assign(process.env, env)
  
  return {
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
  }
})

