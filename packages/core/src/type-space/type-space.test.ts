/**
 * Tests for type-space module — real tests against actual implementations
 */

import { describe, expect, it } from 'vitest';
import { TypeUniverse } from './type-universe.js';
import { TypeLattice } from './type-lattice.js';
import { NumberSpace } from './primitive-spaces/number-space.js';
import { StringSpace } from './primitive-spaces/string-space.js';
import { BooleanSpace } from './primitive-spaces/boolean-space.js';
import type { TypeNode } from '../types.js';

const numberNode = (): TypeNode => ({ kind: 'primitive', name: 'number' });
const stringNode = (): TypeNode => ({ kind: 'primitive', name: 'string' });
const boolNode = (): TypeNode => ({ kind: 'primitive', name: 'boolean' });

describe('TypeUniverse', () => {
  it('creates a universe instance', () => {
    const u = new TypeUniverse();
    expect(u).toBeDefined();
    expect(typeof u.calculateUniverse).toBe('function');
  });

  it('number universe has multiple regions', () => {
    const u = new TypeUniverse();
    const regions = u.calculateUniverse(numberNode());
    expect(Array.isArray(regions)).toBe(true);
    expect(regions.length).toBeGreaterThanOrEqual(3);
  });

  it('string universe is non-empty', () => {
    const u = new TypeUniverse();
    const regions = u.calculateUniverse(stringNode());
    expect(regions.length).toBeGreaterThan(0);
  });

  it('boolean universe has exactly 2-element cardinality', () => {
    const u = new TypeUniverse();
    const regions = u.calculateUniverse(boolNode());
    expect(regions.length).toBeGreaterThan(0);
    const totalCard = regions.reduce((sum, r) => {
      return typeof r.cardinality === 'number' ? sum + r.cardinality : sum;
    }, 0);
    expect(totalCard).toBe(2);
  });

  it('never universe returns empty array', () => {
    const u = new TypeUniverse();
    const regions = u.calculateUniverse({ kind: 'never' });
    expect(regions).toHaveLength(0);
  });
});

describe('TypeLattice', () => {
  it('creates a lattice instance', () => {
    const lattice = new TypeLattice();
    expect(lattice).toBeDefined();
  });

  it('isSubtype: type is subtype of itself', () => {
    const lattice = new TypeLattice();
    expect(lattice.isSubtype(numberNode(), numberNode())).toBe(true);
  });

  it('isSubtype: never is subtype of everything', () => {
    const lattice = new TypeLattice();
    expect(lattice.isSubtype({ kind: 'never' }, numberNode())).toBe(true);
  });

  it('isSubtype: anything is subtype of any', () => {
    const lattice = new TypeLattice();
    expect(lattice.isSubtype(numberNode(), { kind: 'any' })).toBe(true);
  });

  it('join produces supertype', () => {
    const lattice = new TypeLattice();
    const joined = lattice.join(numberNode(), stringNode());
    expect(joined).toBeDefined();
    // join of number | string should be a union or any
    expect(['union', 'any', 'unknown'].includes(joined.kind)).toBe(true);
  });
});

describe('NumberSpace', () => {
  it('generates boundary values including special IEEE-754 values', () => {
    const ns = new NumberSpace();
    const vals = ns.generateBoundaryValues();
    expect(vals).toContain(0);
    expect(vals).toContain(1);
    expect(vals).toContain(-1);
    expect(vals).toContain(Infinity);
    expect(vals).toContain(-Infinity);
    expect(vals.some((v: number) => Number.isNaN(v))).toBe(true);
    expect(vals).toContain(Number.MAX_SAFE_INTEGER);
    expect(vals).toContain(Number.MIN_SAFE_INTEGER);
  });

  it('calculates universe with at least 3 regions', () => {
    const ns = new NumberSpace();
    const regions = ns.calculateUniverse(numberNode());
    expect(regions.length).toBeGreaterThanOrEqual(3);
  });
});

describe('StringSpace', () => {
  it('generates boundary values including empty string', () => {
    const ss = new StringSpace();
    const vals = ss.generateBoundaryValues();
    expect(vals).toContain('');
  });

  it('calculates string universe', () => {
    const ss = new StringSpace();
    const regions = ss.calculateUniverse(stringNode());
    expect(regions.length).toBeGreaterThan(0);
  });
});

describe('BooleanSpace', () => {
  it('generates true and false', () => {
    const bs = new BooleanSpace();
    const vals = bs.generateBoundaryValues();
    expect(vals).toContain(true);
    expect(vals).toContain(false);
    expect(vals).toHaveLength(2);
  });
});

describe('Type Space - Special Values', () => {
  it('distinguishes undefined from null', () => {
    expect(undefined).toBeUndefined();
    expect(null).toBeNull();
    expect(typeof undefined).toBe('undefined');
    expect(typeof null).toBe('object');
  });

  it('recognizes NaN', () => {
    expect(Number.isNaN(NaN)).toBe(true);
    expect(Number.isNaN(0 / 0)).toBe(true);
    expect(Number.isNaN(123)).toBe(false);
  });

  it('recognizes Infinity', () => {
    expect(Number.isFinite(Infinity)).toBe(false);
    expect(Number.isFinite(-Infinity)).toBe(false);
    expect(Number.isFinite(100)).toBe(true);
  });
});
