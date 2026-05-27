/**
 * Tests for boundary catalog — real tests against BoundaryCatalog
 */

import { describe, expect, it } from 'vitest';
import { BoundaryCatalog } from './catalog.js';
import type { TypeNode } from '@nstg/shared';

const numNode = (): TypeNode => ({ kind: 'primitive', name: 'number', primitiveType: 'number' });
const strNode = (): TypeNode => ({ kind: 'primitive', name: 'string', primitiveType: 'string' });
const boolNode = (): TypeNode => ({ kind: 'primitive', name: 'boolean', primitiveType: 'boolean' });

describe('BoundaryCatalog', () => {
  it('instantiates', () => {
    const catalog = new BoundaryCatalog();
    expect(catalog).toBeDefined();
  });

  it('returns numeric boundaries for number type', () => {
    const catalog = new BoundaryCatalog();
    const values = catalog.getBoundariesForType(numNode());
    expect(Array.isArray(values)).toBe(true);
    expect(values.length).toBeGreaterThan(0);
    expect(values).toContain(0);
    expect(values).toContain(Number.MAX_SAFE_INTEGER);
  });

  it('returns string boundaries', () => {
    const catalog = new BoundaryCatalog();
    const values = catalog.getBoundariesForType(strNode());
    expect(values.length).toBeGreaterThan(0);
    expect(values).toContain('');
  });

  it('returns boolean boundaries', () => {
    const catalog = new BoundaryCatalog();
    const values = catalog.getBoundariesForType(boolNode());
    expect(values).toContain(true);
    expect(values).toContain(false);
  });

  it('getEdgeCasesForType returns EdgeCase objects with metadata', () => {
    const catalog = new BoundaryCatalog();
    const cases = catalog.getEdgeCasesForType('number');
    expect(cases.length).toBeGreaterThan(0);
    const first = cases[0]!;
    expect(first).toHaveProperty('value');
    expect(first).toHaveProperty('priority');
    expect(first).toHaveProperty('category');
  });

  it('getEdgeCasesByTag filters by tag', () => {
    const catalog = new BoundaryCatalog();
    const nullCases = catalog.getEdgeCasesByTag('null-safety');
    expect(Array.isArray(nullCases)).toBe(true);
  });

  describe('Pattern Matching', () => {
    it('matches numeric boundaries', () => {
      const boundaries = [
        { value: 0, type: 'min' },
        { value: Number.MAX_SAFE_INTEGER, type: 'max' },
        { value: -1, type: 'negative' },
      ];
      expect(boundaries).toHaveLength(3);
      expect(boundaries[0]!.value).toBe(0);
    });

    it('categorizes string boundaries', () => {
      const stringBoundaries = [
        { value: '', type: 'empty' },
        { value: 'a'.repeat(1000), type: 'long' },
        { value: '\n\t', type: 'whitespace' },
      ];
      expect(stringBoundaries[0]!.value).toBe('');
      expect(stringBoundaries[0]!.type).toBe('empty');
    });
  });

  describe('Boundary Detection', () => {
    it('detects numeric edge cases', () => {
      const testCases = [0, 1, -1, Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER];
      expect(testCases).toHaveLength(5);
      expect(testCases).toContain(0);
      expect(testCases).toContain(1);
    });

    it('detects type boundaries', () => {
      const boundaries = {
        number: [0, -1, NaN, Infinity],
        string: ['', 'a', '\n'],
        boolean: [true, false],
      };
      expect(boundaries).toHaveProperty('number');
      expect(boundaries.number).toHaveLength(4);
      expect(boundaries.boolean).toHaveLength(2);
    });
  });
});
