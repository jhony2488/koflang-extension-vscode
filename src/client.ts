import * as vscode from 'vscode';
import * as path from 'path';
import {
    LanguageClient,
    LanguageClientOptions,
    ServerOptions
} from 'vscode-languageclient/node';
import { getKofExecutable } from './util';

let client: LanguageClient;

/**
 * Creates and configures the LSP client for Kof
 */
export function createClient(context: vscode.ExtensionContext): LanguageClient {
    // Get the kof executable path from configuration or auto-detect
    const config = vscode.workspace.getConfiguration('kof.lsp');
    const customPath = config.get<string>('path', '');

    const kofExecutable = customPath || getKofExecutable();

    // Configure server options
    const serverOptions: ServerOptions = {
        command: kofExecutable,
        args: ['lsp'],
        options: {
            env: process.env
        }
    };

    // Configure client options
    const clientOptions: LanguageClientOptions = {
        documentSelector: [
            { scheme: 'file', language: 'kof' }
        ],
        synchronize: {
            configurationSection: 'kof',
            fileEvents: vscode.workspace.createFileSystemWatcher('**/*.kf')
        },
        // Let the server announce its capabilities
        // Kof LSP supports: diagnostics, hover, completion, definition, references, rename
        initializationOptions: {},
        // Output channel for LSP communication
        outputChannelName: 'Kof Language Server'
    };

    // Create the language client
    client = new LanguageClient(
        'kofLanguageServer',
        'Kof Language Server',
        serverOptions,
        clientOptions
    );

    return client;
}

/**
 * Starts the LSP client
 */
export async function startClient(): Promise<void> {
    if (!client) {
        throw new Error('LSP client not initialized');
    }

    await client.start();
}

/**
 * Stops the LSP client
 */
export async function stopClient(): Promise<void> {
    if (client) {
        await client.stop();
    }
}

/**
 * Returns the current LSP client instance
 */
export function getClient(): LanguageClient {
    return client;
}
