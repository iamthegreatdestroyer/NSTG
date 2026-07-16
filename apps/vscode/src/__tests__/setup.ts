/**
 * Vitest setup file for nstg-vscode extension tests
 *
 * This file is run before all tests and sets up the test environment
 * including the VS Code API mock and other necessary stubs
 */

import { afterEach, beforeEach, vi } from 'vitest';

/**
 * Mock the 'vscode' module globally
 * This must happen before any imports of vscode in tests
 */
vi.mock('vscode', async () => {
  const { mockVscode } = await import('./mocks/vscode.js');
  return mockVscode;
});

/**
 * Reset mocks before each test
 */
beforeEach(() => {
  vi.clearAllMocks();
});

/**
 * Cleanup after each test
 */
afterEach(() => {
  vi.clearAllMocks();
});

/**
 * Suppress console output during tests to reduce noise
 * Comment out if you need to debug test output
 */
global.console = {
  ...console,
  log: vi.fn(),
  debug: vi.fn(),
  info: vi.fn(),
  warn: vi.fn(),
} as any;

/**
 * Set up test-specific global variables
 */
declare global {
  var __TEST__: boolean;
}

globalThis.__TEST__ = true;
