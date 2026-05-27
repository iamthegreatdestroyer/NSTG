/**
 * Test utilities and helpers for NSTG test suite
 */

/**
 * Assert that a value is a specific type
 */
export function assertType<T>(value: unknown, type: string): asserts value is T {
  if (typeof value !== type) {
    throw new Error(`Expected type '${type}', got '${typeof value}'`);
  }
}

/**
 * Assert that a value is an array and not empty
 */
export function assertNonEmptyArray<T>(value: unknown): asserts value is T[] {
  if (!Array.isArray(value)) throw new Error(`Expected array, got ${typeof value}`);
  if (value.length === 0) throw new Error('Expected non-empty array');
}

/**
 * Assert that a value is defined (not null or undefined)
 */
export function assertDefined<T>(value: T | null | undefined): asserts value is T {
  if (value === undefined) throw new Error('Expected defined value, got undefined');
  if (value === null) throw new Error('Expected defined value, got null');
}

/**
 * Create a test timeout wrapper
 */
export function withTimeout(ms: number) {
  return { timeout: ms };
}

/**
 * Utility to create mock functions with tracking
 */
export function createMockFn<T extends (...args: any[]) => any>(
  implementation?: T
): {
  fn: T;
  calls: any[][];
  callCount: number;
  reset: () => void;
} {
  const calls: any[][] = [];
  const fn = ((...args: any[]) => {
    calls.push(args);
    return implementation?.(...args);
  }) as T;

  return {
    fn,
    calls,
    get callCount() {
      return calls.length;
    },
    reset() {
      calls.length = 0;
    },
  };
}

/**
 * Utility to compare arrays by content, not reference
 */
export function arrayEquals<T>(a: T[], b: T[], compareFn?: (x: T, y: T) => boolean): boolean {
  if (a.length !== b.length) return false;
  const compare = compareFn ?? ((x: T, y: T) => x === y);
  return a.every((val, idx) => compare(val, b[idx]!));
}

/**
 * Utility to deep compare objects
 */
export function deepEquals<T extends Record<string, any>>(a: T, b: T): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!(key in b)) return false;
    const valA = a[key];
    const valB = b[key];
    if (typeof valA === 'object' && typeof valB === 'object' && valA !== null && valB !== null) {
      if (!deepEquals(valA, valB)) return false;
    } else if (valA !== valB) {
      return false;
    }
  }
  return true;
}
