/**
 * Test utilities for nstg-vscode extension
 *
 * Provides helper functions and fixtures for testing VS Code extension functionality
 */

import { vi } from 'vitest';
import type { ExtensionContext, TextDocument, TextEditor } from 'vscode';
import { mockExtensionContext, mockTextDocument, mockTextEditor, mockWindow } from '../mocks/vscode.js';

/**
 * Create a mock extension context with custom options
 */
export function createMockExtensionContext(
  overrides: Partial<ExtensionContext> = {}
): ExtensionContext {
  return {
    ...mockExtensionContext,
    ...overrides,
  } as ExtensionContext;
}

/**
 * Create a mock text document with custom content
 */
export function createMockTextDocument(
  options: {
    fileName?: string;
    languageId?: string;
    content?: string;
  } = {}
): TextDocument {
  const { fileName = '/mock/file.ts', languageId = 'typescript', content = '' } = options;

  return {
    ...mockTextDocument,
    fileName,
    languageId,
    getText: vi.fn(() => content),
    uri: { fsPath: fileName } as any,
  } as unknown as TextDocument;
}

/**
 * Create a mock text editor with custom document
 */
export function createMockTextEditor(
  options: {
    fileName?: string;
    languageId?: string;
    content?: string;
  } = {}
): TextEditor {
  const document = createMockTextDocument(options);

  return {
    ...mockTextEditor,
    document,
  } as unknown as TextEditor;
}

/**
 * Reset all VS Code API mocks
 */
export function resetVSCodeMocks(): void {
  vi.clearAllMocks();
}

/**
 * Verify that a command was registered
 */
export function verifyCommandRegistered(commandId: string): boolean {
  const calls = mockWindow.showInformationMessage.mock.calls;
  return calls.some(call => call.includes(commandId));
}

/**
 * Get the last call arguments for a mock function
 */
export function getLastMockCall(mockFn: ReturnType<typeof vi.fn>): any[] {
  const calls = mockFn.mock.calls;
  // calls[idx] is any[] | undefined under noUncheckedIndexedAccess
  return calls[calls.length - 1] ?? [];
}

/**
 * Create a test fixture for analyzing a function
 */
export function createFunctionAnalysisFixture(code: string) {
  return {
    code,
    document: createMockTextDocument({ content: code, languageId: 'typescript' }),
  };
}

/**
 * Wait for async operations in tests
 */
export async function waitFor(callback: () => boolean, timeout = 1000): Promise<void> {
  const startTime = Date.now();

  while (!callback()) {
    if (Date.now() - startTime > timeout) {
      throw new Error('Timeout waiting for condition');
    }
    await new Promise(resolve => setTimeout(resolve, 10));
  }
}

/**
 * Create a resolved promise for testing async flows
 */
export function resolvedPromise<T>(value: T): Promise<T> {
  return Promise.resolve(value);
}

/**
 * Create a rejected promise for testing error handling
 */
export function rejectedPromise(error: Error): Promise<never> {
  return Promise.reject(error);
}

export default {
  createMockExtensionContext,
  createMockTextDocument,
  createMockTextEditor,
  resetVSCodeMocks,
  verifyCommandRegistered,
  getLastMockCall,
  createFunctionAnalysisFixture,
  waitFor,
  resolvedPromise,
  rejectedPromise,
};
