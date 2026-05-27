/**
 * NSTG Jest Plugin tests
 */

import { describe, expect, it } from 'vitest';
import plugin from './index.js';

describe('Jest Plugin', () => {
  it('exports default plugin object', () => {
    expect(plugin).toBeDefined();
    expect(typeof plugin).toBe('object');
  });

  it('has preset property', () => {
    expect(plugin).toHaveProperty('preset');
    expect(plugin.preset).toBe('NSTG');
  });
});
