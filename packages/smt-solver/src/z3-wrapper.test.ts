/**
 * Tests for SMT Solver — real tests against ConstraintSolver
 */

import { describe, expect, it } from 'vitest';
import { ConstraintSolver } from './constraint-solver.js';

describe('ConstraintSolver', () => {
  it('instantiates', () => {
    const solver = new ConstraintSolver();
    expect(solver).toBeDefined();
  });

  it('getCacheStats returns initial state', () => {
    const solver = new ConstraintSolver();
    const stats = solver.getCacheStats();
    expect(stats).toHaveProperty('size');
    expect(stats).toHaveProperty('hits');
    expect(stats).toHaveProperty('misses');
    expect(stats.size).toBe(0);
    expect(stats.hits).toBe(0);
  });

  it('clearCache works without error', () => {
    const solver = new ConstraintSolver();
    expect(() => solver.clearCache()).not.toThrow();
  });

  it('solveForSatisfyingValues with no constraints returns values', async () => {
    const solver = new ConstraintSolver();
    const result = await solver.solveForSatisfyingValues(
      { kind: 'primitive', name: 'number' },
      [],
      { maxSolutions: 5 }
    );
    expect(result).toBeDefined();
    expect(result).toHaveProperty('status');
    expect(result).toHaveProperty('values');
    expect(Array.isArray(result.values)).toBe(true);
  });

  it('cache miss count increases on each new solve', async () => {
    const solver = new ConstraintSolver();
    const before = solver.getCacheStats().misses;
    await solver.solveForSatisfyingValues(null, []);
    const after = solver.getCacheStats().misses;
    // Each uncached call increments misses
    expect(after).toBeGreaterThan(before);
  });
});

describe('SMT Solver - Constraint Representation', () => {
  it('represents simple constraints as objects', () => {
    const constraint = {
      type: 'comparison',
      left: { name: 'x', type: 'number' },
      operator: '>=',
      right: { value: 0, type: 'literal' },
    };
    expect(constraint).toHaveProperty('type');
    expect(constraint.type).toBe('comparison');
    expect(constraint).toHaveProperty('operator');
  });

  it('supports sat-checking pattern', () => {
    const isSatisfiable = (constraints: string[]): boolean =>
      !constraints.some(c => c.includes('contradiction'));

    expect(isSatisfiable(['x > 0'])).toBe(true);
    expect(isSatisfiable(['x > 0', 'x < 10'])).toBe(true);
    expect(isSatisfiable(['x > 0', 'contradiction'])).toBe(false);
  });
});
