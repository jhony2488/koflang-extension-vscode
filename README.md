# Kof Language Support for VS Code

Syntax highlighting, snippets, and full Language Server Protocol (LSP) integration for Kof (.kf) in Visual Studio Code and Cursor.

## Features

### Syntax & Editing
- **Syntax highlighting** for Kof language files (.kf, .kof) with:
  - Functions and classes in blue
  - Types (Path, List, Map, etc.) in teal
  - Constants (val, const) in purple
  - Control flow keywords (if, while, catch) in bold purple
  - Print functions (print, println) in yellow
  - Exception types in orange
  - Variables in light blue
  - Numbers in green
  - Strings in orange
  - Comments in green italic
- **Custom color theme** - "Kof Color Theme" for enhanced syntax highlighting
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
   This will generate a `.vsix` file (e.g., `kof-language-support-0.2.2.vsix`).

5. Install the extension in VS Code:
   ```bash
   code --install-extension kof-language-support-0.2.2.vsix
   ```

6. Install the extension in Cursor:
   ```bash
   cursor --install-extension kof-language-support-0.2.2.vsix
   ```

### From Marketplace (Coming Soon)

The extension will be published to the Visual Studio Marketplace and Open VSX Registry once available.

## Usage

Once installed, open any `.kf` or `.kof` file to see syntax highlighting and use the available snippets.

### Enabling the Color Theme

To get the best syntax highlighting experience with custom colors:

1. Open VS Code settings (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Type "Color Theme" and select "Preferences: Color Theme"
3. Choose "Kof Color Theme" from the list

This theme provides:
- Blue for functions and classes
- Teal for types (Path, List, Map, Optional, etc.)
- Purple for constants (val, const)
- Bold purple for control flow (if, while, catch, try)
- Yellow for print functions (print, println, readLine, etc.)
- Orange for exception types
- Light blue for variables
- Green for numbers
- Orange for strings
- Green italic for comments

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
├── themes/             # Custom color theme for Kof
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

The extension provides comprehensive syntax highlighting for Kof with the following elements:

### Highlighted Elements

- **Functions & Methods**: Function names in blue
- **Classes**: Class names in blue
- **Types**: Built-in types in teal (Path, File, List, Map, Set, Optional, HashMap, HashSet, Pair, Triple, Result, Either, etc.)
- **Constants**: `val` and `const` keywords in purple
- **Control Flow**: `if`, `else`, `while`, `for`, `do`, `switch`, `case`, `break`, `continue`, `return`, `throw`, `try`, `catch`, `finally` in bold purple
- **Print Functions**: `print`, `println`, `printErr`, `printlnErr`, `readLine`, `readInt`, `readDouble`, `readBool` in yellow
- **Built-in Functions**: `listOf`, `json` in light blue
- **Exceptions**: Exception types in orange (Exception, IOException, NullPointerException, IllegalArgumentException, etc.)
- **Variables**: Variable names in light blue
- **Numbers**: Numeric literals in green
- **Strings**: String literals in orange
- **Comments**: Comments in green italic
- **Operators**: Arithmetic, comparison, logical, bitwise, and assignment operators

### Supported Types

The grammar recognizes and highlights these common types:
- Primitive types: `bool`, `byte`, `short`, `int`, `long`, `float`, `double`, `char`, `string`
- Wrapper types: `Bool`, `Byte`, `Short`, `Int`, `Long`, `Float`, `Double`, `Char`, `String`
- Collections: `List`, `ArrayList`, `Map`, `HashMap`, `Set`, `HashSet`
- I/O: `Path`, `File`, `Directory`, `FileInputStream`, `FileOutputStream`, `BufferedReader`, `BufferedWriter`, `PrintWriter`, `Scanner`
- Utilities: `Optional`, `Pair`, `Triple`, `Result`, `Either`, `Unit`, `Nothing`, `Any`, `AnyRef`, `AnyVal`

### Supported Exceptions

Exception types are highlighted in orange:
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
