import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'tests/',
        '**/*.config.*',
        '**/*.d.ts',
        '**/routeTree.gen.ts',
        '**/dist/',
        '**/.tanstack-start/',
      ],
      thresholds: {
        lines: 90,
        branches: 85,
        functions: 90,
        statements: 90,
      },
    },
  },
  resolve: {
    alias: {
      '~': resolve(__dirname, './apps/web/src'),
      '@calc-engine': resolve(__dirname, './packages/calc-engine/src'),
      '@shared-types': resolve(__dirname, './packages/shared-types'),
      '@shared-schemas': resolve(__dirname, './packages/shared-schemas'),
      '@ui': resolve(__dirname, './packages/ui'),
    },
  },
})

