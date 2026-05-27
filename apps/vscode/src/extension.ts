/**
 * NSTG VS Code Extension — Negative Space Test Generator
 */

import * as path from 'path';
import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
  const analyze = vscode.commands.registerCommand('nstg.generateTests', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      void vscode.window.showWarningMessage('NSTG: Open a TypeScript file first.');
      return;
    }

    const filePath = editor.document.uri.fsPath;
    if (!filePath.endsWith('.ts') && !filePath.endsWith('.js')) {
      void vscode.window.showWarningMessage('NSTG: Only TypeScript/JavaScript files are supported.');
      return;
    }

    void vscode.window.showInformationMessage(
      `NSTG: Analyzing ${path.basename(filePath)}…`
    );
  });

  const analyzeFunction = vscode.commands.registerCommand('nstg.analyzeFunction', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      void vscode.window.showWarningMessage('NSTG: Open a TypeScript file first.');
      return;
    }
    void vscode.window.showInformationMessage('NSTG: Analyzing function at cursor…');
  });

  const showSpace = vscode.commands.registerCommand('nstg.showNegativeSpace', () => {
    void vscode.window.showInformationMessage('NSTG: Negative space visualization coming soon.');
  });

  context.subscriptions.push(analyze, analyzeFunction, showSpace);
}

export function deactivate(): void {
  // cleanup
}
