import * as vscode from 'vscode';
import { createClient } from './client';
import { getKofExecutable } from './util';

let client: any;

/**
 * Get the active file path or empty string
 */
function activeFile(): string {
    const ed = vscode.window.activeTextEditor;
    return ed ? ed.document.uri.fsPath : '';
}

/**
 * Get the kof executable path from configuration
 */
function kofBin(): string {
    const config = vscode.workspace.getConfiguration('kof');
    return config.get<string>('lsp.path', '') || getKofExecutable();
}

/**
 * Get the target backend from configuration
 */
function kofTarget(): string {
    const config = vscode.workspace.getConfiguration('kof');
    return config.get<string>('target', 'jvm') || 'jvm';
}

/**
 * Run a kof command in an integrated terminal
 */
function runKof(args: string[]): void {
    const term = vscode.window.createTerminal({ name: 'Kof' });
    term.show();
    term.sendText([kofBin(), ...args].join(' '), true);
}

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

        // Register CLI commands
        const commands = {
            'kof.build': () => runKof(['build', '.', '--target', kofTarget()]),
            'kof.run': () => runKof(['run', activeFile() || '.', '--target', kofTarget()]),
            'kof.test': () => runKof(['test', '.', '--target', kofTarget()]),
            'kof.check': () => runKof(['check', activeFile() || '.']),
            'kof.fmt': () => runKof(['fmt', activeFile() || '.']),
            'kof.serve': () => runKof(['serve', activeFile() || '.']),
            'kof.selectTarget': async () => {
                const backend = await vscode.window.showQuickPick(
                    ['jvm', 'native', 'js', 'android'],
                    { placeHolder: 'Kof backend' }
                );
                if (!backend) return;
                const cfg = vscode.workspace.getConfiguration('kof');
                await cfg.update('target', backend, vscode.ConfigurationTarget.Workspace);
                vscode.window.showInformationMessage('Kof target: ' + backend);
            },
        };

        for (const [id, fn] of Object.entries(commands)) {
            context.subscriptions.push(vscode.commands.registerCommand(id, fn));
        }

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
