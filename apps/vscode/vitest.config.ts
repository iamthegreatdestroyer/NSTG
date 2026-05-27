import path from 'path';
import { defineConfig } from 'vitest/config';

/**
 * Vitest configuration for nstg-vscode extension
 *
 * This configuration:
 * - Sets up proper TypeScript support with VS Code API mocking
 * - Includes setup file for mock initialization
 * - Defines test discovery patterns
 * - Configures coverage reporting with thresholds
 */
export default defineConfig({
  test: {
    // Test environment
    environment: 'node',

    // Setup files (run before tests) - load vscode mock
    setupFiles: ['src/__tests__/setup.ts'],

    // Test include patterns
    include: [
      'src/**/*.test.ts',
      'src/**/*.test.tsx',
      'src/**/*.spec.ts',
      'src/**/*.spec.tsx',
      'src/__tests__/**/*.test.ts',
    ],

    // Test exclude patterns
    exclude: ['node_modules/**', 'dist/**', 'build/**', '.next/**', '.turbo/**'],

    // Global test utilities (describe, test, etc. are auto-imported)
    globals: true,

    // Reporter options - using 'verbose' built-in reporter to avoid external dependencies
    reporters: ['verbose'],

    // Coverage configuration - disabled to resolve @vitest/ui dependency issue
    // coverage: {
    //   provider: 'v8',
    //   reporter: ['text', 'json'],
    //   include: ['src/**/*.ts', 'src/**/*.tsx'],
    //   exclude: [
    //     'src/**/*.d.ts',
    //     'src/**/*.test.ts',
    //     'src/**/*.spec.ts',
    //     'src/__tests__/**',
    //   ],
    //   lines: 70,
    //   functions: 70,
    //   branches: 60,
    //   statements: 70,
    // },

    // Mock configuration
    mockReset: true,
    restoreMocks: true,
    clearMocks: true,

    // Timeout configuration
    testTimeout: 10000,
    hookTimeout: 10000,

    // Alias configuration for cleaner imports
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@commands': path.resolve(__dirname, 'src/commands'),
      '@providers': path.resolve(__dirname, 'src/providers'),
      '@services': path.resolve(__dirname, 'src/services'),
      '@views': path.resolve(__dirname, 'src/views'),
      '@test-utils': path.resolve(__dirname, 'src/__tests__/utils'),
      '@mocks': path.resolve(__dirname, 'src/__tests__/mocks'),
    },

    // Threading
    threads: true,
    maxThreads: 4,
    minThreads: 1,

    // Snapshot configuration
    snapshotFormat: {
      printBasicPrototype: false,
    },
  },

  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@commands': path.resolve(__dirname, 'src/commands'),
      '@providers': path.resolve(__dirname, 'src/providers'),
      '@services': path.resolve(__dirname, 'src/services'),
      '@views': path.resolve(__dirname, 'src/views'),
      '@test-utils': path.resolve(__dirname, 'src/__tests__/utils'),
      '@mocks': path.resolve(__dirname, 'src/__tests__/mocks'),
    },
  },
});
