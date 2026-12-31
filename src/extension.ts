import * as vscode from 'vscode';
import { createClient } from './client';

let client: any;

/**
 * This method is called when your extension is activated
 * Your extension is activated the very first time the command is executed
 */
export function activate(context: vscode.ExtensionContext) {
    console.log('Kof Language Support extension is now active!');

    try {
        // Create the LSP client
        client = createClient(context);

        // Start the LSP client
        client.start().then(() => {
            console.log('Kof Language Server started successfully');
            vscode.window.showInformationMessage('Kof Language Server started');
        }).catch((error: Error) => {
            console.error('Failed to start Kof Language Server:', error);
            vscode.window.showErrorMessage(
                `Failed to start Kof Language Server: ${error.message}. ` +
                'Please ensure Kof is installed and in your PATH. ' +
                'You can configure the path in settings under kof.lsp.path'
            );
        });

        // Add client to subscriptions for cleanup
        context.subscriptions.push({
            dispose: () => {
                if (client) {
                    client.stop();
                }
            }
        });

    } catch (error) {
        console.error('Error activating Kof extension:', error);
        vscode.window.showErrorMessage(
            'Error activating Kof Language Support extension. ' +
            'Please check the console for details.'
        );
    }
}

/**
 * This method is called when your extension is deactivated
 */
export function deactivate(): Promise<void> | undefined {
    console.log('Deactivating Kof Language Support extension');

    if (client) {
        return client.stop();
    }

    return undefined;
}
