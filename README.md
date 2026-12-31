# Kof Language Support for VS Code

Syntax highlighting, snippets, and full Language Server Protocol (LSP) integration for Kof (.kf) in Visual Studio Code and Cursor.

## Features

### Syntax & Editing
- **Syntax highlighting** for Kof language files (.kf, .kof)
- **Code snippets** for common Kof patterns
- **Language configuration** including:
  - Line comments (`//`)
  - Block comments (`/* */`)
  - Auto-closing brackets and quotes
  - Bracket matching

### LSP Features (requires Kof LSP server)
- **Diagnostics** - Real-time error checking and warnings
- **Go to Definition** - Navigate to function/class/variable definitions (F12)
- **Hover Information** - Type information and documentation on hover
- **Auto-complete** - Semantic code completion based on type inference
- **Code Lens** - Reference counts and quick actions
- **Breadcrumbs** - Structure navigation at the top of the editor
- **Formatter** - Code formatting according to style guidelines

## Installation

### From VSIX file

1. Install [Node.js](https://nodejs.org/) (version 18 or higher)

2. Install the [vsce](https://github.com/microsoft/vscode-vsce) packaging tool:
   ```bash
   npm install -g @vscode/vsce
   ```

3. Install dependencies and build the extension:
   ```bash
   npm install
   npm run compile
   ```

4. Package the extension:
   ```bash
   vsce package
   ```
   This will generate a `.vsix` file (e.g., `kof-language-support-0.2.0.vsix`).

5. Install the extension in VS Code:
   ```bash
   code --install-extension kof-language-support-0.2.0.vsix
   ```

6. Install the extension in Cursor:
   ```bash
   cursor --install-extension kof-language-support-0.2.0.vsix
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

### Prerequisites

- Node.js 18 or higher
- npm

### Building the Extension

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Package the extension
vsce package
```

### Development Workflow

```bash
# Watch for changes and auto-compile
npm run watch

# Lint the code
npm run lint
```

### Project Structure

```
kof-extension/
├── src/
│   ├── extension.ts    # Extension entry point
│   ├── client.ts       # LSP client configuration
│   └── util.ts         # Utility functions
├── syntaxes/           # TextMate grammar
├── snippets/           # Code snippets
├── out/                # Compiled JavaScript (generated)
└── package.json        # Extension manifest
```

### Testing LSP Features

1. Install the extension
2. Open a `.kf` file in VS Code
3. Verify the Kof Language Server starts (check Output channel)
4. Test LSP features:
   - Diagnostics: Introduce a syntax error and check for red squiggles
   - Go to Definition: Place cursor on a symbol and press F12
   - Hover: Hover over a symbol to see type information
   - Auto-complete: Type `.` to trigger completion
   - Code Lens: Check for reference counts above functions
   - Breadcrumbs: Verify structure navigation at top of editor
   - Formatter: Press `Shift+Alt+F` to format document

## About Kof

Kof is a general-purpose, statically typed programming language with the philosophy "Less code. More intention." It compiles to JVM, Native, and JavaScript targets from the same source code.

Learn more about Kof: [https://github.com/KofLang/Kof4j](https://github.com/KofLang/Kof4j)

## License

This extension is licensed under GPL-3.0-only, matching the Kof language license.

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

## Configuration

### Kof LSP Server Path

If the extension cannot find the `kof` executable automatically, you can configure the path in VS Code settings:

```json
{
  "kof.lsp.path": "/path/to/kof"
}
```

### LSP Trace

To debug LSP communication, enable trace output:

```json
{
  "kof.lsp.trace.server": "verbose"
}
```

Options: `off`, `messages`, `verbose`
