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
      lines: 85,
      functions: 85,
      branches: 80,
      statements: 85,
    },
    testTimeout: 5000,
  },
});
