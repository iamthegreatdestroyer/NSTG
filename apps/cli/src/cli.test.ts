/**
 * NSTG CLI tests
 */

import { describe, expect, it } from 'vitest';
import { main } from './index.js';

describe('CLI', () => {
  it('exports main function', () => {
    expect(typeof main).toBe('function');
  });

  it('exports analyzeFile function', async () => {
    const mod = await import('./index.js');
    expect(typeof mod.analyzeFile).toBe('function');
  });

  it('has default export', async () => {
    const mod = await import('./index.js');
    expect(mod.default).toBeDefined();
  });
});
