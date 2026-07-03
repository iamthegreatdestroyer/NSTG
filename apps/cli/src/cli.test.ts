/**
 * NSTG CLI tests
 */

import { describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { main, analyzeFile } from './index.js';

// Repo root's examples/, addressed relative to this file rather than
// process.cwd() (which analyzeFile resolves against) -- cwd varies
// depending on how/where the test runner is invoked from.
const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const DIVIDE_FIXTURE = join(REPO_ROOT, 'examples', 'divide.ts');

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

  it('analyzeFile actually generates and writes real test cases (not just a callable stub)', () => {
    // main() was previously defined, exported, and correctly wired as the
    // package.json "bin" target, but nothing ever called it -- a
    // `typeof main === 'function'` check alone can't catch that class of
    // bug, since main really is a function, it's just never invoked. This
    // exercises the actual analysis pipeline end to end.
    const outDir = mkdtempSync(join(tmpdir(), 'nstg-test-'));
    try {
      analyzeFile(DIVIDE_FIXTURE, outDir);
      const outFile = join(outDir, 'divide.nstg.test.ts');
      const content = readFileSync(outFile, 'utf-8');
      expect(content.length).toBeGreaterThan(0);
      expect(content).toContain('divide');
    } finally {
      rmSync(outDir, { recursive: true, force: true });
    }
  });
});
