"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtensionContext = exports.window = exports.workspace = void 0;
// Minimal mock for vscode module needed for tests
exports.workspace = {
    getConfiguration: jest.fn().mockReturnValue({
        get: jest.fn(),
    }),
    createFileSystemWatcher: jest.fn(),
};
exports.window = {
    showInformationMessage: jest.fn(),
    showErrorMessage: jest.fn(),
};
exports.ExtensionContext = jest.fn();
//# sourceMappingURL=vscode.js.map