/**
 * Sample test to verify test infrastructure is working
 *
 * This test demonstrates:
 * - VS Code API mocking
 * - Test setup and teardown
 * - Using test helpers
 */

import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import * as vscode from 'vscode';
import { createMockExtensionContext, resetVSCodeMocks } from './utils/test-helpers.js';

describe('VS Code Extension Infrastructure', () => {
  beforeEach(() => {
    resetVSCodeMocks();
  });

  afterEach(() => {
    resetVSCodeMocks();
  });

  test('should have VS Code API available', () => {
    expect(vscode).toBeDefined();
    expect(vscode.window).toBeDefined();
    expect(vscode.commands).toBeDefined();
    expect(vscode.workspace).toBeDefined();
  });

  test('should be able to create extension context', () => {
    const context = createMockExtensionContext();

    expect(context).toBeDefined();
    expect(context.extensionUri).toBeDefined();
    expect(context.subscriptions).toBeDefined();
    expect(Array.isArray(context.subscriptions)).toBe(true);
  });

  test('should be able to register commands', () => {
    const registerSpy = vscode.commands.registerCommand;

    expect(registerSpy).toBeDefined();
    registerSpy('test.command', () => {
      console.log('test');
    });

    expect(registerSpy).toHaveBeenCalled();
  });

  test('should be able to show messages', () => {
    const showInfo = vscode.window.showInformationMessage;

    expect(showInfo).toBeDefined();
    showInfo('Test message');

    expect(showInfo).toHaveBeenCalledWith('Test message');
  });

  test('extension context has proper state management', () => {
    const context = createMockExtensionContext();

    expect(context.workspaceState).toBeDefined();
    expect(context.globalState).toBeDefined();

    // Verify state methods exist
    expect(context.workspaceState.get).toBeDefined();
    expect(context.workspaceState.update).toBeDefined();
    expect(context.globalState.get).toBeDefined();
    expect(context.globalState.update).toBeDefined();
  });

  test('can access Uri utilities', () => {
    const filePath = '/test/file.ts';
    const uri = vscode.Uri.file(filePath);

    expect(uri).toBeDefined();
    expect(typeof uri).toBe('string');
    expect(uri).toContain('file://');
  });
});
