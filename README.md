# Kof Language Support for VS Code

Syntax highlighting, snippets, and full Language Server Protocol (LSP) integration for Kof (.kf) in Visual Studio Code and Cursor.

## Features

### Syntax & Editing
- **Syntax highlighting** for Kof language files (.kf, .kof) using standard TextMate scopes
  - Works with any VS Code theme (Dracula, One Dark Pro, Monokai, etc.)
  - Highlights functions, classes, types, keywords, constants, and more
- **Code snippets** for common Kof patterns
- **Language configuration** including:
  - Line comments (`//`)
  - Block comments (`/* */`)
  - Auto-closing brackets and quotes
  - Bracket matching

### LSP Features (requires Kof LSP server)

> **Note:** These features require the Kof LSP server to be installed and available in your system PATH or configured via the `kof.lsp.path` setting. The extension provides the LSP client that connects to the external `kof lsp` server.

- **Diagnostics** - Real-time error checking and warnings
- **Go to Definition** - Navigate to function/class/variable definitions (F12)
- **Hover Information** - Type information and documentation on hover
- **Auto-complete** - Semantic code completion based on type inference
- **Find References** - Find all references to a symbol
- **Rename** - Rename symbols across the project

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
   This will generate a `.vsix` file (e.g., `kof-language-support-0.2.3.vsix`).

5. Install the extension in VS Code:
   ```bash
   code --install-extension kof-language-support-0.2.3.vsix
   ```

6. Install the extension in Cursor:
   ```bash
   cursor --install-extension kof-language-support-0.2.3.vsix
   ```

### From Marketplace (Coming Soon)

The extension will be published to the Visual Studio Marketplace and Open VSX Registry once available.

## Usage

Once installed, open any `.kf` or `.kof` file to see syntax highlighting and use the available snippets. The syntax highlighting works automatically with your current theme (Dracula, One Dark Pro, etc.).

## Enabling All Features

### Basic Features (Automatic)
The following features work immediately after installing the extension:
- **Syntax highlighting** - Automatic for all `.kf` and `.kof` files
- **Code snippets** - Type snippet prefixes to expand them
- **Language configuration** - Auto-closing brackets, comments, etc.

### LSP Features (Requires Kof LSP Server)
To enable advanced LSP features (diagnostics, go to definition, hover, auto-complete, find references, rename), you need to install the Kof LSP server:

1. **Install Kof** - Download and install Kof from [https://github.com/KofLang/Kof4j](https://github.com/KofLang/Kof4j)

2. **Verify Installation** - Make sure the `kof` executable is in your system PATH:
   ```bash
   kof --version
   ```

3. **Configure Path (if needed)** - If Kof is not in your PATH, configure the path in VS Code settings:
   - Open VS Code Settings (Ctrl+,)
   - Search for "kof.lsp.path"
   - Enter the full path to your `kof` executable
   - Example (Windows): `C:\kof\bin\kof.exe`
   - Example (macOS/Linux): `/usr/local/bin/kof`

4. **Verify LSP is Working**:
   - Open a `.kf` file in VS Code
   - Open the Output panel (View → Output)
   - Select "Kof Language Server" from the dropdown
   - You should see a message like "Kof Language Server started successfully"
   - If you see an error, check that the `kof` executable path is correct

### Troubleshooting

**LSP server not starting:**
- Ensure Kof is installed and the `kof` command works in your terminal
- Check the VS Code Output panel for error messages
- Verify the `kof.lsp.path` setting if Kof is not in your PATH

**Syntax highlighting not working:**
- Reload the VS Code window (Developer: Reload Window)
- Ensure the file extension is `.kf` or `.kof`
- Check that the extension is enabled in the Extensions panel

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
├── syntaxes/           # TextMate grammar for syntax highlighting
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
   - Find References: Right-click a symbol and select "Find All References"
   - Rename: Right-click a symbol and select "Rename Symbol" (F2)

## About Kof

Kof is a general-purpose, statically typed programming language with the philosophy "Less code. More intention." It compiles to JVM, Native, and JavaScript targets from the same source code.

Learn more about Kof: [https://github.com/KofLang/Kof4j](https://github.com/KofLang/Kof4j)

## License

This extension is licensed under GPL-3.0-only, matching the Kof language license.

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

## Syntax Highlighting

The extension provides comprehensive syntax highlighting for Kof using standard TextMate scopes. This means the highlighting works automatically with any VS Code theme (Dracula, One Dark Pro, Monokai, etc.).

### Highlighted Elements

- **Functions & Methods**: Function names
- **Classes**: Class names
- **Types**: Built-in types (Path, File, List, Map, Set, Optional, HashMap, HashSet, Pair, Triple, Result, Either, etc.)
- **Constants**: `val` and `const` keywords
- **Control Flow**: `if`, `else`, `while`, `for`, `do`, `switch`, `case`, `break`, `continue`, `return`, `throw`, `try`, `catch`, `finally`
- **Print Functions**: `print`, `println`, `printErr`, `printlnErr`, `readLine`, `readInt`, `readDouble`, `readBool`
- **Built-in Functions**: `listOf`, `json`
- **Exceptions**: Exception types (Exception, IOException, NullPointerException, IllegalArgumentException, etc.)
- **Variables**: Variable names
- **Numbers**: Numeric literals
- **Strings**: String literals
- **Comments**: Comments
- **Operators**: Arithmetic, comparison, logical, bitwise, and assignment operators

### Supported Types

> **Note:** The grammar uses a generic pattern that matches any capitalized identifier as a type. This means it will highlight the types listed below as well as any custom types or class names you define.

The grammar recognizes and highlights these common types:
- Primitive types: `bool`, `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `string`
- Wrapper types: `Bool`, `Byte`, `Short`, `Int`, `Long`, `Float`, `Double`, `Char`, `String`
- Collections: `List`, `ArrayList`, `Map`, `HashMap`, `Set`, `HashSet`
- I/O: `Path`, `File`, `Directory`, `FileInputStream`, `FileOutputStream`, `BufferedReader`, `BufferedWriter`, `PrintWriter`, `Scanner`
- Utilities: `Optional`, `Pair`, `Triple`, `Result`, `Either`, `Unit`, `Nothing`, `Any`, `AnyRef`, `AnyVal`

### Supported Exceptions

Exception types are highlighted:
- `Exception`, `RuntimeException`
- `IOException`, `FileNotFoundException`
- `NullPointerException`, `IndexOutOfBoundsException`
- `IllegalArgumentException`, `IllegalStateException`
- `ArithmeticException`, `ClassCastException`, `NumberFormatException`
- `ParseException`, `SQLException`, `TimeoutException`
- `InterruptedException`, `ConcurrentModificationException`
- `NoSuchElementException`, `UnsupportedOperationException`

## Configuration

### Kof LSP Server Path

If the extension cannot find the `kof` executable automatically, you can configure the path in VS Code settings:

```json
{
  "kof.lsp.path": "/path/to/kof"
}
```

### Formatting

The Kof LSP server does not include formatting capabilities. To format Kof code, use the `kof fmt` command:

```bash
kof fmt <file.kf>
```

To format in place:

```bash
kof fmt <file.kf> -w
```
