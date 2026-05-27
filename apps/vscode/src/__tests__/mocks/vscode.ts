/**
 * VS Code API Mock
 *
 * Provides a complete mock of the VS Code extension API for testing
 * This module stubs all major VS Code APIs that nstg-vscode extension uses
 *
 * @see https://code.visualstudio.com/docs/extensionAPI/vscode-api
 */

import { vi } from 'vitest';

/**
 * Mock VS Code window module
 */
export const mockWindow = {
  showInformationMessage: vi.fn(),
  showWarningMessage: vi.fn(),
  showErrorMessage: vi.fn(),
  showQuickPick: vi.fn(),
  showInputBox: vi.fn(),
  createTextEditorDecorationType: vi.fn(),
  createStatusBarItem: vi.fn(() => ({
    show: vi.fn(),
    hide: vi.fn(),
    dispose: vi.fn(),
  })),
  activeTextEditor: undefined,
  get visibleTextEditors() {
    return [];
  },
};

/**
 * Mock VS Code commands module
 */
export const mockCommands = {
  registerCommand: vi.fn(),
  registerTextEditorCommand: vi.fn(),
  executeCommand: vi.fn(),
  getCommands: vi.fn().mockResolvedValue([]),
};

/**
 * Mock VS Code workspace module
 */
export const mockWorkspace = {
  workspaceFolders: undefined,
  getConfiguration: vi.fn(() => ({
    get: vi.fn(),
    has: vi.fn(),
    inspect: vi.fn(),
    update: vi.fn(),
  })),
  findFiles: vi.fn().mockResolvedValue([]),
  openTextDocument: vi.fn(),
  saveAll: vi.fn(),
};

/**
 * Mock VS Code languages module
 */
export const mockLanguages = {
  registerCodeActionsProvider: vi.fn(),
  registerHoverProvider: vi.fn(),
  registerCompletionItemProvider: vi.fn(),
  getDiagnostics: vi.fn(() => []),
  createDiagnosticCollection: vi.fn(() => ({
    set: vi.fn(),
    clear: vi.fn(),
    delete: vi.fn(),
    dispose: vi.fn(),
  })),
};

/**
 * Mock VS Code debug module
 */
export const mockDebug = {
  startDebugging: vi.fn(),
  stopDebugging: vi.fn(),
  registerDebugAdapterTrackerFactory: vi.fn(),
};

/**
 * Mock VS Code Uri class
 */
export class MockUri {
  static file(path: string) {
    return `file:///${path}`;
  }

  static parse(value: string) {
    return {
      scheme: 'file',
      authority: '',
      path: value,
      query: '',
      fragment: '',
    };
  }

  static joinPath(base: string, ...pathSegments: string[]) {
    return `${base}/${pathSegments.join('/')}`;
  }
}

/**
 * Mock VS Code Position class
 */
export class MockPosition {
  constructor(
    public line: number,
    public character: number
  ) {}
}

/**
 * Mock VS Code Range class
 */
export class MockRange {
  constructor(
    public start: MockPosition,
    public end: MockPosition
  ) {}
}

/**
 * Mock VS Code TextDocument
 */
export const mockTextDocument = {
  uri: MockUri.file('/mock/file.ts'),
  fileName: '/mock/file.ts',
  isUntitled: false,
  languageId: 'typescript',
  version: 1,
  isDirty: false,
  isClosed: false,
  getText: vi.fn(() => ''),
  getWordRangeAtPosition: vi.fn(),
  lineAt: vi.fn(),
  save: vi.fn(),
};

/**
 * Mock VS Code TextEditor
 */
export const mockTextEditor = {
  document: mockTextDocument,
  selection: { start: new MockPosition(0, 0), end: new MockPosition(0, 0) },
  selections: [],
  visibleRanges: [],
  options: { tabSize: 2 },
  viewColumn: 1 as any,
  edit: vi.fn(),
  setDecorations: vi.fn(),
  revealRange: vi.fn(),
};

/**
 * Mock VS Code ExtensionContext
 */
export const mockExtensionContext = {
  extensionUri: MockUri.file('/mock/extension'),
  extensionPath: '/mock/extension',
  globalStoragePath: '/mock/storage/global',
  storagePath: '/mock/storage',
  logPath: '/mock/logs',
  extensionMode: 1,
  subscriptions: [],
  workspaceState: {
    get: vi.fn(),
    update: vi.fn(),
    keys: vi.fn(() => []),
  },
  globalState: {
    get: vi.fn(),
    update: vi.fn(),
    keys: vi.fn(() => []),
  },
  secrets: {
    get: vi.fn(),
    store: vi.fn(),
    delete: vi.fn(),
    onDidChange: {
      event: vi.fn(),
      fire: vi.fn(),
    },
  },
  asAbsolutePath: vi.fn((path: string) => `/mock/extension/${path}`),
};

/**
 * Complete mock VS Code module
 * This is what gets returned when someone does `import * as vscode from 'vscode'`
 */
export const mockVscode = {
  window: mockWindow,
  commands: mockCommands,
  workspace: mockWorkspace,
  languages: mockLanguages,
  debug: mockDebug,
  Uri: MockUri,
  Position: MockPosition,
  Range: MockRange,
  TextDocument: mockTextDocument,
  TextEditor: mockTextEditor,
  ExtensionContext: mockExtensionContext,

  // Enum values
  ViewColumn: {
    One: 1,
    Two: 2,
    Three: 3,
  },

  DiagnosticSeverity: {
    Error: 0,
    Warning: 1,
    Information: 2,
    Hint: 3,
  },

  ExtensionMode: {
    Production: 1,
    Development: 2,
    Test: 3,
  },

  // Event emitter stub
  EventEmitter: vi.fn(() => ({
    event: vi.fn(),
    fire: vi.fn(),
    dispose: vi.fn(),
  })),
};

/**
 * Stub the 'vscode' module for test imports
 * This ensures any file that imports vscode gets the mock
 */
vi.stubGlobal('vscode', mockVscode);

export default mockVscode;
