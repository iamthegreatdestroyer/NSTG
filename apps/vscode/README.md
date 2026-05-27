# nstg-vscode

VS Code extension for [NSTG (Negative Space Test Generator)](../../), providing an integrated development experience for analyzing uncovered code paths and generating tests for gaps in coverage.

## Features

- 🎯 **Analyze Functions** - Detect untested code paths in your functions
- 🧪 **Generate Tests** - Automatically create tests for negative space regions
- 📊 **Visualize Coverage** - See what your tests actually cover
- ⚡ **Real-time Analysis** - Get feedback as you code
- 🔧 **Configurable** - Customize NSTG behavior via VS Code settings

## Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "NSTG"
4. Click Install

## Usage

### Generate Tests for Current File

1. Open a TypeScript/JavaScript file
2. Right-click in the editor
3. Select "NSTG: Generate Negative Space Tests"

### Analyze Function Coverage

1. Select a function definition
2. Run "NSTG: Analyze Function Coverage" from the command palette
3. View the analysis results in the side panel

### Show Negative Space Visualization

1. Run "NSTG: Show Negative Space Visualization" from the command palette
2. Explore the interactive visualization of uncovered code paths

## Configuration

### VS Code Settings

Add to your `.vscode/settings.json`:

```json
{
  "nstg.maxNegativeSpaceRegions": 1000,
  "nstg.maxBoundaryTests": 100,
  "nstg.enableAutoAnalysis": true,
  "nstg.autoAnalysisDelay": 1000
}
```

### Configuration Options

| Option                         | Type    | Default | Description                    |
| ------------------------------ | ------- | ------- | ------------------------------ |
| `nstg.maxNegativeSpaceRegions` | number  | 1000    | Maximum regions to analyze     |
| `nstg.maxBoundaryTests`        | number  | 100     | Maximum test cases to generate |
| `nstg.enableAutoAnalysis`      | boolean | true    | Analyze on file save           |
| `nstg.autoAnalysisDelay`       | number  | 1000    | Debounce delay (ms)            |

## Development

### Prerequisites

- Node.js 18+
- pnpm 8.15+
- VS Code 1.85+

### Setup

```bash
# Install dependencies
pnpm install

# Build the extension
pnpm build

# Run in development mode
pnpm dev
```

### Testing

The extension includes comprehensive test coverage with mocked VS Code APIs.

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate coverage report
pnpm test:coverage

# Run specific test file
pnpm test src/__tests__/vscode-api.test.ts
```

### Test Infrastructure

The test infrastructure is built with:

- **Vitest** - Fast unit test framework
- **VS Code API Mocks** - Complete mock of VS Code extensibility APIs
- **Test Utilities** - Helper functions for common test scenarios

#### Test File Structure

```
src/
├── __tests__/
│   ├── setup.ts              # Global test setup
│   ├── mocks/
│   │   └── vscode.ts         # VS Code API mocks
│   ├── utils/
│   │   └── test-helpers.ts   # Test helper functions
│   └── vscode-api.test.ts    # Sample tests
├── commands/
│   └── *.test.ts             # Command tests
├── providers/
│   └── *.test.ts             # Provider tests
└── services/
    └── *.test.ts             # Service tests
```

#### Creating Tests

1. Create a test file with `.test.ts` or `.spec.ts` extension
2. Import test utilities:

```typescript
import { describe, test, expect } from 'vitest';
import * as vscode from 'vscode';
import { createMockExtensionContext } from '../utils/test-helpers';

describe('My Feature', () => {
  test('should work correctly', () => {
    // Test code here
  });
});
```

3. Run tests with `pnpm test` or `pnpm test:watch`

#### Using Test Helpers

```typescript
import {
  createMockExtensionContext,
  createMockTextDocument,
  createMockTextEditor,
  resetVSCodeMocks,
} from '../utils/test-helpers';

// Create mocks with custom data
const context = createMockExtensionContext();
const doc = createMockTextDocument({
  content: 'const x = 42;',
  languageId: 'typescript',
});

// Reset mocks between tests
resetVSCodeMocks();
```

### Debugging

#### Debug in VS Code

1. Press `Ctrl+Shift+D` to open Debug view
2. Select "Run Extension" or "Extension Tests"
3. Press F5 to start debugging
4. Breakpoints work as expected

#### Debug Tests

```bash
# Run tests with debugging
node --inspect-brk ./node_modules/.bin/vitest --run

# Then open chrome://inspect in Chrome DevTools
```

### Project Structure

```
apps/vscode/
├── src/
│   ├── index.ts              # Extension entry point
│   ├── commands/             # Extension commands
│   │   ├── generate-tests.ts
│   │   └── analyze-function.ts
│   ├── providers/            # VS Code providers
│   │   ├── code-actions.ts
│   │   └── hover-provider.ts
│   ├── services/             # Business logic
│   │   ├── analyzer.ts
│   │   └── test-generator.ts
│   ├── views/                # UI components
│   │   └── sidepanel.ts
│   └── __tests__/            # Tests and mocks
├── media/                    # Icons and assets
├── package.json
├── vitest.config.ts          # Test configuration
└── tsconfig.json
```

### Building

```bash
# Build for distribution
pnpm build

# Build outputs to dist/

# The extension.js file is the compiled entry point
```

### Debugging Output

Enable verbose logging:

```bash
# Set environment variable
export NSTG_DEBUG=true

# Or in VS Code settings:
{
  "nstg.logLevel": "debug"
}
```

## Troubleshooting

### Extension doesn't activate

- Ensure you have a TypeScript/JavaScript file open
- Check the Output panel (View → Output → NSTG)
- Reload VS Code window (Cmd+Shift+P → "Reload Window")

### Tests not running

```bash
# Ensure dependencies are installed
pnpm install

# Rebuild if node_modules is corrupted
pnpm clean
pnpm install

# Run with verbose output
pnpm test --reporter=verbose
```

### Type errors in tests

- Ensure `src/__tests__/tsconfig.json` exists
- Clear compilation cache: `pnpm clean`
- Rebuild: `pnpm build`

### Coverage reports not generating

```bash
# Install coverage provider
pnpm add -D @vitest/coverage-v8

# Generate coverage
pnpm test:coverage

# Report is in ./coverage/index.html
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Make your changes
4. Add tests for new functionality
5. Ensure tests pass (`pnpm test`)
6. Ensure code is formatted (`pnpm format`)
7. Commit your changes
8. Push to the branch
9. Create a Pull Request

## Publishing

To publish a new version:

```bash
# Update version in package.json
# Update CHANGELOG.md

# Package the extension
pnpm package

# This creates a .vsix file ready for publishing to VS Code Marketplace
```

## License

This project is dual-licensed:

- **AGPL-3.0-or-later** - For open-source use
- **Commercial License** - For proprietary use

See [LICENSE](../../LICENSE) and [LICENSE-COMMERCIAL.md](../../LICENSE-COMMERCIAL.md) for details.

## Support

- 📖 [NSTG Documentation](../../docs)
- 🐛 [Report Issues](../../issues)
- 💬 [Discussions](../../discussions)
- 📧 Email: support@nstg.dev

## Resources

- [VS Code Extension API](https://code.visualstudio.com/docs/extensionAPI/overview)
- [Vitest Documentation](https://vitest.dev/)
- [NSTG Main Repository](../../README.md)
