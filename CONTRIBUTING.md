# Contributing Guide

This guide describes the expected workflow for contributing to the Kof Language Support extension for VS Code. The goal is to keep changes small, verifiable, and consistent with the Kof language and the project's LSP architecture.

## Project Principles

- **Local-First and Privacy:** The extension runs locally and does not send code or user data to external services. The LSP server (`kof lsp`) runs locally via stdio.
- **Small Changes:** Solve the requested problem without including unrelated refactors or files.
- **Code and Documentation Together:** Update documentation (README.md) when the change alters behavior, configuration, or the state of a feature.
- **Verifiable Behavior:** Explain how the change was validated. Do not declare a capability as functional if it is only described or configurable.
- **Explicit Failures:** Do not hide errors or return success when an operation fails.

## Project Philosophy

- The extension is written in TypeScript for compatibility with the VS Code API.
- Use TypeScript with explicit types and maintain the code patterns already used in the project.
- Keep the modular structure: `extension.ts` (entry point), `client.ts` (LSP client), `util.ts` (utilities).
- Run `npm run compile` after TypeScript changes. Add tests when possible.
- Prefer official VS Code libraries (`vscode-languageclient`) for LSP integration.
- Do not introduce unnecessary external dependencies. Check license and compatibility before adding.

## Branches

Create a branch from the base branch defined for the task. Use a prefix and a short name in kebab-case:

```text
feat/<summary>
fix/<summary>
docs/<summary>
refactor/<summary>
test/<summary>
chore/<summary>
```

Examples:

- `feat/add-formatter-provider`
- `fix/lsp-server-path-detection`
- `docs/update-installation-guide`

Avoid generic names like `update`, `changes`, or `branch1`.

## Commits

Use messages in Conventional Commits format:

```text
<type>: <short summary in imperative>
```

Common types:

- `feat`: adds capability;
- `fix`: corrects behavior;
- `docs`: changes documentation;
- `refactor`: reorganizes code without changing behavior;
- `test`: adds or fixes tests;
- `build`: changes compilation or dependencies;
- `chore`: maintenance without functional change.

Examples:

```text
feat: add document formatting provider
fix: handle missing kof binary gracefully
docs: update LSP configuration instructions
test: add LSP client initialization tests
```

Each commit should represent a coherent unit. Do not include generated files (`out/`, `*.js.map`), `node_modules/`, or temporary files. Never commit secrets to the Git history.

## Pull Requests

The PR should allow someone to understand the reason for the change, what was altered, and how to review the result. Include:

1. **Context and Objective:** Problem or need addressed.
2. **What Changed:** Relevant components and files, with before/after behavior when applicable.
3. **How to Validate:** Commands executed and results; list unexecuted tests and the reason.
4. **Documentation:** Updated documents or justification for why they are not needed.
5. **Configuration and Compatibility:** New keys, default changes, migrations, or environment requirements.
6. **Limitations and Risks:** What is not yet covered, especially compatibility with Kof LSP server versions.
7. **Visual Evidence:** Screenshots or recordings when there is an interface change.

Suggested template:

```markdown
## Objective
<!-- What problem does this PR solve? -->

## Changes
-

## Validation
- [ ] `npm run compile` — result:
- [ ] `vsce package` — result:
- [ ] Manual test in VS Code — result:

## Documentation and configuration
-

## Limitations / risks
-
```

Do not mark a feature as complete just because its options were added to `package.json`. Update README.md only when there is code and evidence compatible with the new state.

## Before Requesting Review

- Check `git diff` and confirm that you did not include changes unrelated to the task.
- Run `npm run compile` and verify there are no TypeScript errors.
- Confirm there are no secrets, temporary files, or `node_modules/` in the diff.
- Ensure that names, examples, and behavior described in the PR correspond to the code.
- Test the extension in VS Code/Cursor to verify that changes work as expected.

## Testing Changes

### Compilation

```bash
npm run compile
```

### Running Tests

The project includes integration tests that verify the Kof LSP server is working correctly. These tests execute the actual `kof` binary without mocks.

**Prerequisites:**
- Kof must be installed and available in your system PATH
- On CI/CD, ensure Kof is installed before running tests

**Run all tests:**
```bash
npm test
```

**Run tests in watch mode:**
```bash
npm run test:watch
```

**Test coverage:**
- Tests verify the Kof executable can be found
- Tests verify the LSP server starts without crashing
- Tests verify the LSP server responds to standard LSP requests (initialize, shutdown)
- Tests use real execution of the `kof lsp` command

**Note:** Tests will fail if Kof is not installed. This is intentional - we want to verify the extension works with the actual Kof LSP server.

### Packaging

```bash
vsce package
```

### Local Installation for Testing

```bash
code --install-extension kof-language-support-0.x.0.vsix
```

### Debugging

Use the VS Code debugger with the "Run Extension" configuration in `.vscode/launch.json` (create if necessary) to debug the extension in development.

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (GPL-3.0-only).
