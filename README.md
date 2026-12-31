# Kof Language Support for VS Code

Syntax highlighting, snippets and language configuration for Kof (.kf) in Visual Studio Code and Cursor.

## Features

- **Syntax highlighting** for Kof language files (.kf, .kof)
- **Code snippets** for common Kof patterns
- **Language configuration** including:
  - Line comments (`//`)
  - Block comments (`/* */`)
  - Auto-closing brackets and quotes
  - Bracket matching

## Installation

### From VSIX file

1. Install the [vsce](https://github.com/microsoft/vscode-vsce) packaging tool:
   ```bash
   npm install -g @vscode/vsce
   ```

2. Navigate to the extension directory and package it:
   ```bash
   cd vscode-kof
   vsce package
   ```
   This will generate a `.vsix` file (e.g., `kof-language-support-0.1.0.vsix`).

3. Install the extension in VS Code:
   ```bash
   code --install-extension kof-language-support-0.1.0.vsix
   ```

4. Install the extension in Cursor:
   ```bash
   cursor --install-extension kof-language-support-0.1.0.vsix
   ```

### From Marketplace (Coming Soon)

The extension will be published to the Visual Studio Marketplace and Open VSX Registry once available.

## Usage

Once installed, open any `.kf` or `.kof` file to see syntax highlighting and use the available snippets.

### Available Snippets

- `main` - Main function template
- `class` - Class declaration
- `fun` - Function declaration
- `if` - If statement
- `ife` - If-else statement
- `for` - For loop
- `forin` - For-in loop
- `while` - While loop
- `try` - Try-catch block
- `tryf` - Try-catch-finally block
- `record` - Record declaration
- `interface` - Interface declaration
- `import` - Import statement
- `package` - Package declaration
- `psf` - Public static field
- `prf` - Private field
- `ctor` - Constructor
- `lambda` - Lambda expression
- `spawn` - Spawn task
- `ret` - Return statement
- `print` - Print statement
- `var` - Variable declaration
- `val` - Immutable value declaration

## Development

### Building the Extension

```bash
cd vscode-kof
vsce package
```

### Testing Syntax Highlighting

1. Open a `.kf` file in VS Code
2. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on macOS)
3. Select "Developer: Inspect Editor Tokens and Scopes"
4. Verify that tokens are correctly scoped (e.g., `source.kof`, `keyword.control.kof`, `storage.type.kof`)

## About Kof

Kof is a general-purpose, statically typed programming language with the philosophy "Less code. More intention." It compiles to JVM, Native, and JavaScript targets from the same source code.

Learn more about Kof: [https://github.com/KofLang/Kof4j](https://github.com/KofLang/Kof4j)

## License

This extension is licensed under GPL-3.0-only, matching the Kof language license.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Future Enhancements

This extension currently provides syntax highlighting via TextMate grammar. Future plans include:

- Integration with the Kof Language Server Protocol (LSP) for:
  - Real-time error checking
  - Go to definition
  - Code completion
  - Hover information
  - Semantic highlighting
