import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    exclude: ['node_modules/**', 'dist/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json'],
      exclude: ['node_modules/', 'dist/', '**/*.{spec,test}.ts', '**/types.ts', 'src/index.ts'],
      lines: 80,
      functions: 80,
      branches: 70,
      statements: 80,
    },
    testTimeout: 15000,
  },
});
