/**
 * Global Test Setup
 *
 * This file provides shared test utilities and fixtures used across all NSTG packages.
 * It is imported by the Vitest configuration and runs before any tests execute.
 *
 * @see packages/shared/vitest.config.ts - Vitest configuration
 * @see packages/shared/package.json - Test script references
 */

import { afterEach, vi } from 'vitest';

/**
 * Global test timeout configuration
 * Most tests should complete within 5 seconds
 * Extended timeout for tests that involve I/O or async operations
 */
const DEFAULT_TEST_TIMEOUT = 5000;
const EXTENDED_TEST_TIMEOUT = 10000;

/**
 * Mock console methods to reduce test output noise
 * Tests can override with vi.restoreAllMocks() if needed
 */
global.console = {
  ...console,
  // Silence debug logs during tests
  debug: vi.fn(),
  // Silence info logs during tests
  info: vi.fn(),
  // Keep warn and error for visibility
  warn: console.warn,
  error: console.error,
};

/**
 * Global test matchers customization
 * Add any custom matchers here that should be available in all tests
 */
declare global {
  namespace Vi {
    interface Matchers<R> {
      // Custom matchers can be added here
    }
  }
}

/**
 * Cleanup after each test
 * This ensures tests don't pollute each other with side effects
 */
afterEach(() => {
  // Clear all mocks automatically
  vi.clearAllMocks();
});

/**
 * Export test utilities
 * These can be imported and used in any test file
 */
export const testUtils = {
  /**
   * Create a mock async function that resolves with given value
   */
  mockResolve: <T>(value: T) => vi.fn().mockResolvedValue(value),

  /**
   * Create a mock async function that rejects with given error
   */
  mockReject: (error: Error) => vi.fn().mockRejectedValue(error),

  /**
   * Wait for a condition to be true (useful for async state changes)
   */
  waitFor: async (condition: () => boolean, timeout = 1000): Promise<void> => {
    const startTime = Date.now();
    while (!condition()) {
      if (Date.now() - startTime > timeout) {
        throw new Error('waitFor timeout exceeded');
      }
      await new Promise(resolve => setTimeout(resolve, 10));
    }
  },

  /**
   * Create a spy on an object method
   */
  spyOn: (obj: Record<string, any>, method: string) => {
    return vi.spyOn(obj, method as any);
  },
};

/**
 * Export timeout constants for use in tests
 */
export const testTimeouts = {
  DEFAULT: DEFAULT_TEST_TIMEOUT,
  EXTENDED: EXTENDED_TEST_TIMEOUT,
};
