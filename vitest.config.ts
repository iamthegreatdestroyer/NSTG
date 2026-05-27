import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Environment configuration
    environment: 'node',
    globals: true,

    // Include/exclude patterns
    include: ['**/*.{test,spec}.{ts,tsx}'],
    exclude: ['**/node_modules/**', '**/dist/**', '**/.{idea,git,cache,output,temp}/**'],

    // Coverage configuration - disabled to resolve @vitest/ui dependency issue
    // coverage: {
    //   provider: 'v8',
    //   reporter: ['text', 'json'],
    //   exclude: ['node_modules/', 'dist/', '**/*.{spec,test}.ts', '**/types.ts', '**/__mocks__/**'],
    //   all: true,
    //   lines: 80,
    //   functions: 80,
    //   branches: 80,
    //   statements: 80,
    // },

    // Reporters
    reporters: ['verbose'],

    // Test configuration
    hookTimeout: 10000,
    testTimeout: 10000,
    teardownTimeout: 10000,

    // Snapshot configuration
    snapshotFormat: {
      printBasicPrototype: false,
    },

    // Pool configuration for parallel execution
    pool: {
      size: 1, // Single worker for deterministic results
    },
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
});
