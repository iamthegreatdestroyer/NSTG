/**
 * Simple divide function — smoke test for NSTG CLI
 *
 * Run: nstg analyze examples/divide.ts
 * Expected output: test cases including division by zero (b=0)
 */
export function divide(a: number, b: number): number {
  return a / b;
}

export function safeDivide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}
