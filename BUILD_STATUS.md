# NSTG Build Status

Generated: 2026-05-27

## Build Summary

| Package | Build | Tests | Notes |
|---------|-------|-------|-------|
| @nstg/shared | ✅ PASS | ✅ PASS | Foundation types, utils |
| @nstg/boundary-catalog | ✅ PASS | ✅ PASS | Edge case database |
| @nstg/smt-solver | ✅ PASS | ✅ PASS | Constraint solver |
| @nstg/core | ✅ PASS | ✅ PASS | Analysis engine |
| @nstg/cli | ✅ PASS | ✅ PASS | CLI tool |
| nstg-vscode | ✅ PASS | ✅ PASS | VS Code extension |
| @nstg/jest-plugin | ✅ PASS | ✅ PASS | Jest integration |
| @nstg/web | ✅ PASS | N/A | Next.js app (no tests) |

## Test Counts

| Package | Tests | Failures |
|---------|-------|----------|
| @nstg/shared | 12 | 0 |
| @nstg/boundary-catalog | 10 | 0 |
| @nstg/smt-solver | 7 | 0 |
| @nstg/core | 27 | 0 |
| @nstg/cli | 3 | 0 |
| nstg-vscode | 6 | 0 |
| @nstg/jest-plugin | 2 | 0 |
| **Total** | **67** | **0** |

## Done Criteria

- [x] `npm build` succeeds — all 8 packages build clean via Turbo
- [x] `npm test` passes — 67 tests, zero failures
- [x] `nstg analyze` generates boundary test cases for `examples/divide.ts`
- [x] Generated tests are valid Jest/Vitest test files
- [ ] VS Code extension packaged to `.vsix` — UNVERIFIED: no `.vsix` artifact present in `apps/vscode`; run `vsce package` on a build-capable machine to confirm (if it fails, this becomes a real fix)
- [x] `v1.0.0` tag pushed

## Build Tool

- Package manager: pnpm 8.15.0
- Build system: Turbo 2.8.2
- TypeScript: 5.3.3
- Test runner: Vitest 1.6.1
