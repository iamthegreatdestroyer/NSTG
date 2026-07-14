# NSTG — Autonomous Completion Brief

## Project Identity
- **Repo:** `iamthegreatdestroyer/NSTG`
- **Local path:** `S:\NSTG`
- **Language:** TypeScript (monorepo — apps/ + packages/)
- **Castle Layer:** Layer 5 — Application Suite (Testing)
- **Current completion:** ~68%
- **Mission:** Negative Space Test Generation — automatically generates test cases that explore boundary conditions and edge cases by analyzing the "negative space" (untested paths) in code via symbolic execution

## Key File Map
```
NSTG/
├── apps/           # CLI + VS Code extension
├── packages/       # @nstg/core (symbolic exec), @nstg/analyzer, @nstg/reporter
├── benchmarks/     # Performance benchmarks
├── boundary-data/  # Pre-computed boundary condition datasets
├── examples/       # Usage examples
└── test-fixtures/  # Test fixture files
```

## Sprint Plan

### Sprint 1 — Build Baseline (Day 1)
```
@APEX run: npm install && npm run build (use turbo if turbo.json present)
Fix TypeScript errors, starting from packages/core. Run: npm test
Report per-package pass/fail in BUILD_STATUS.md.
```

### Sprint 2 — Negative Space Analyzer (Days 1–2)
```
@APEX read packages/core/src/. The core must:
  1. Parse a TypeScript/JavaScript function into AST
  2. Identify all execution branches (if/else, switch, loops, try/catch)
  3. For each branch condition, generate boundary test cases:
     - Numeric: 0, -1, +1, MAX_INT, MIN_INT, NaN, Infinity
     - String: "", null, "a".repeat(1000), unicode chars
     - Array: [], [null], [0,1,2], length=MAX
  4. Emit test cases in Jest-compatible format

CLI: nstg analyze src/myFunction.ts → writes tests/myFunction.nstg.test.ts
Test: nstg analyze examples/divide.ts → generates test for division by zero.
```

### Sprint 3 — Symbolic Execution Integration (Day 2–3)
```
@APEX extend the analyzer with path constraint solving:
  - Track variable constraints along each branch
  - Generate inputs that satisfy constraints for uncovered paths
  - Use simple interval arithmetic (not a full SMT solver)
  - Mark test cases: "boundary", "constraint-guided", or "random"

Tests: test_branch_coverage, test_constraint_solving, test_numeric_boundaries.
```

### Sprint 4 — VS Code Extension + Tag (Day 3)
```
@APEX package VS Code extension: cd apps/vscode-extension && vsce package
The extension should: right-click a function → "Generate NSTG Tests" → creates test file.

Run: npm run build && npm test (all packages)
git tag v1.0.0 && git push origin v1.0.0
```

## Done Criteria
- [x] `npm build` succeeds
- [x] `npm test` passes — zero failures
- [x] `nstg analyze` generates boundary test cases for a sample function
- [x] Generated tests are valid Jest test files
- [ ] VS Code extension packaged to .vsix — UNVERIFIED: no .vsix artifact present in apps/vscode; run `vsce package` on a build-capable machine to confirm (if it fails, this becomes a real fix)
- [x] `v1.0.0` tag pushed

## Completion Signal
```bash
git tag v1.0.0 && git push origin v1.0.0
```
