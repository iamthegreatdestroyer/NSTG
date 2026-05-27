/**
 * Test utilities and helpers for shared package
 * @packageDocumentation
 */

import { describe, expect, it } from 'vitest';
import { arrayEquals, createMockFn, deepEquals } from './test-utils.js';

describe('Test Utilities', () => {
  describe('arrayEquals', () => {
    it('should return true for equal arrays', () => {
      const a = [1, 2, 3];
      const b = [1, 2, 3];
      expect(arrayEquals(a, b)).toBe(true);
    });

    it('should return false for different length arrays', () => {
      const a = [1, 2, 3];
      const b = [1, 2];
      expect(arrayEquals(a, b)).toBe(false);
    });

    it('should return false for arrays with different values', () => {
      const a = [1, 2, 3];
      const b = [1, 2, 4];
      expect(arrayEquals(a, b)).toBe(false);
    });

    it('should support custom compare function', () => {
      const a = [{ id: 1 }, { id: 2 }];
      const b = [{ id: 1 }, { id: 2 }];
      const compareFn = (x: { id: number }, y: { id: number }) => x.id === y.id;
      expect(arrayEquals(a, b, compareFn)).toBe(true);
    });
  });

  describe('deepEquals', () => {
    it('should return true for equal objects', () => {
      const a = { x: 1, y: 2 };
      const b = { x: 1, y: 2 };
      expect(deepEquals(a, b)).toBe(true);
    });

    it('should return false for objects with different values', () => {
      const a = { x: 1, y: 2 };
      const b = { x: 1, y: 3 };
      expect(deepEquals(a, b)).toBe(false);
    });

    it('should handle nested objects', () => {
      const a = { x: 1, nested: { y: 2 } };
      const b = { x: 1, nested: { y: 2 } };
      expect(deepEquals(a, b)).toBe(true);
    });
  });

  describe('createMockFn', () => {
    it('should track function calls', () => {
      const mock = createMockFn((x: number) => x * 2);
      mock.fn(5);
      mock.fn(10);
      expect(mock.callCount).toBe(2);
      expect(mock.calls).toHaveLength(2);
      expect(mock.calls[0]?.[0]).toBe(5);
      expect(mock.calls[1]?.[0]).toBe(10);
    });

    it('should reset call history', () => {
      const mock = createMockFn(() => {});
      mock.fn();
      expect(mock.callCount).toBe(1);
      mock.reset();
      expect(mock.callCount).toBe(0);
    });
  });
});
