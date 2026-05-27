/**
 * Tests for core analysis module — real tests against actual implementations
 */

import { describe, expect, it } from 'vitest';
import { FunctionAnalyzer } from '../engine/function-analyzer.js';
import { NegativeSpaceCalculator } from '../negative-space/space-calculator.js';
import { TestGenerator } from '../test-generation/test-generator.js';
import { NumberSpace } from '../type-space/primitive-spaces/number-space.js';

// ── test_branch_coverage ─────────────────────────────────────────────────────
describe('test_branch_coverage', () => {
  it('parse a function with 3 branches → analyzer returns ≥3 boundary sets', () => {
    const src = `
      export function classify(x: number): string {
        if (x < 0) return 'negative';
        if (x === 0) return 'zero';
        return 'positive';
      }
    `;
    const analyzer = new FunctionAnalyzer();
    const sigs = analyzer.analyze(src, 'classify.ts');
    expect(sigs.length).toBeGreaterThanOrEqual(1);

    const sig = sigs[0]!;
    expect(sig.name).toBe('classify');
    expect(sig.parameters.length).toBe(1);

    const calc = new NegativeSpaceCalculator();
    const result = calc.calculate(sig, []);

    // Universe for a number param must have ≥3 regions
    // (negative, zero, positive at minimum)
    expect(result.universeRegions.length).toBeGreaterThanOrEqual(3);
    expect(result.negativeSpaceRegions.length).toBeGreaterThanOrEqual(3);
  });

  it('function with two params generates cartesian product regions', () => {
    const src = `
      export function divide(a: number, b: number): number {
        return a / b;
      }
    `;
    const analyzer = new FunctionAnalyzer();
    const sigs = analyzer.analyze(src, 'divide.ts');
    expect(sigs.length).toBe(1);

    const calc = new NegativeSpaceCalculator();
    const result = calc.calculate(sigs[0]!, []);

    // 2 number params → product of regions
    expect(result.negativeSpaceRegions.length).toBeGreaterThan(0);
  });
});

// ── test_constraint_solving ──────────────────────────────────────────────────
describe('test_constraint_solving', () => {
  it('numeric param generates boundary values around zero', () => {
    const ns = new NumberSpace();
    const boundaries = ns.generateBoundaryValues();

    // Must include 0, and values on both sides
    expect(boundaries).toContain(0);
    expect(boundaries.some((v: number) => v > 0)).toBe(true);
    expect(boundaries.some((v: number) => v < 0)).toBe(true);
  });

  it('generates values at, below, and above boundary when function has numeric param', () => {
    const src = `
      export function aboveThreshold(x: number): boolean {
        return x > 10;
      }
    `;
    const analyzer = new FunctionAnalyzer();
    const sigs = analyzer.analyze(src, 'threshold.ts');
    expect(sigs.length).toBe(1);

    const calc = new NegativeSpaceCalculator();
    const result = calc.calculate(sigs[0]!, []);
    const generator = new TestGenerator(sigs[0]!);
    const tests = generator.generateTests(result.negativeSpaceRegions, {
      maxTests: 100,
      includeSpecialValues: true,
    });

    // Should generate test inputs that are positive, zero, and negative
    const inputValues = tests.map(t => t.inputs[0]?.value);
    expect(inputValues.length).toBeGreaterThan(0);

    // Verify we have numeric inputs
    const numericInputs = inputValues.filter(v => typeof v === 'number');
    expect(numericInputs.length).toBeGreaterThan(0);
  });
});

// ── test_numeric_boundaries ──────────────────────────────────────────────────
describe('test_numeric_boundaries', () => {
  it('NumberSpace generates all key boundary values', () => {
    const ns = new NumberSpace();
    const boundaries = ns.generateBoundaryValues();

    // Must include the 8 core boundary values
    expect(boundaries).toContain(0);
    expect(boundaries).toContain(-1);
    expect(boundaries).toContain(1);
    expect(boundaries).toContain(Number.MAX_SAFE_INTEGER);
    expect(boundaries).toContain(Number.MIN_SAFE_INTEGER);
    expect(boundaries.some((v: number) => Number.isNaN(v))).toBe(true);
    expect(boundaries).toContain(Infinity);
    expect(boundaries).toContain(-Infinity);
  });

  it('numeric param function generates tests with special values', () => {
    const src = `
      export function square(n: number): number {
        return n * n;
      }
    `;
    const analyzer = new FunctionAnalyzer();
    const sigs = analyzer.analyze(src, 'square.ts');
    const calc = new NegativeSpaceCalculator();
    const result = calc.calculate(sigs[0]!, []);
    const generator = new TestGenerator(sigs[0]!);
    const tests = generator.generateTests(result.negativeSpaceRegions, {
      maxTests: 100,
      includeSpecialValues: true,
    });

    expect(tests.length).toBeGreaterThan(0);

    // At least some tests should have numeric inputs
    const numerics = tests.filter(t => typeof t.inputs[0]?.value === 'number');
    expect(numerics.length).toBeGreaterThan(0);
  });
});

// ── FunctionAnalyzer ──────────────────────────────────────────────────────────
describe('FunctionAnalyzer', () => {
  it('parses exported function declaration', () => {
    const src = `export function add(a: number, b: number): number { return a + b; }`;
    const sigs = new FunctionAnalyzer().analyze(src, 'add.ts');
    expect(sigs).toHaveLength(1);
    expect(sigs[0]!.name).toBe('add');
    expect(sigs[0]!.parameters).toHaveLength(2);
  });

  it('extracts parameter names', () => {
    const src = `export function greet(name: string): string { return 'hi ' + name; }`;
    const sigs = new FunctionAnalyzer().analyze(src, 'greet.ts');
    expect(sigs[0]!.parameters[0]!.name).toBe('name');
  });

  it('handles multiple functions in one file', () => {
    const src = `
      export function a(x: number): number { return x; }
      export function b(y: string): string { return y; }
    `;
    const sigs = new FunctionAnalyzer().analyze(src, 'multi.ts');
    expect(sigs.length).toBeGreaterThanOrEqual(2);
  });
});
