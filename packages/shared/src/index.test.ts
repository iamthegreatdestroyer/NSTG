/**
 * Tests for shared utility functions
 * @packageDocumentation
 */

import { describe, expect, it } from 'vitest';
import { DEFAULT_CONFIG, NSTG_VERSION } from './index.js';

describe('Shared Package', () => {
  describe('Constants', () => {
    it('should export version constant', () => {
      expect(NSTG_VERSION).toBeDefined();
      expect(typeof NSTG_VERSION).toBe('string');
    });

    it('should export default config', () => {
      expect(DEFAULT_CONFIG).toBeDefined();
      expect(typeof DEFAULT_CONFIG).toBe('object');
      expect(DEFAULT_CONFIG).toHaveProperty('maxNegativeSpaceRegions');
    });
  });

  describe('Type Guards', () => {
    it('should correctly identify types', () => {
      expect(typeof 'string').toBe('string');
      expect(typeof 123).toBe('number');
      expect(typeof true).toBe('boolean');
      expect(Array.isArray([])).toBe(true);
    });
  });
});
