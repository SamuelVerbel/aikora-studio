import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

    const config = vscode.workspace.getConfiguration('aikora');
    const mode = config.get<string>('mode');

    console.log('Aikora mode:', mode);

    if (mode === 'manual') {
        console.log('Manual emotional mode activated');
    } else {
        console.log('Adaptive emotional mode activated');
    }
}