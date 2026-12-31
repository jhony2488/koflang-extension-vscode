# Tests

This directory contains integration tests for the Kof Language Support extension.

## Test Philosophy

These tests use **real execution** of the Kof LSP server without mocks. This ensures that the extension actually works with the real Kof binary rather than just with mocked responses.

## Prerequisites

To run these tests, you must have Kof installed and available in your system PATH:

```bash
kof --version
```

If Kof is not installed, the tests will fail intentionally - this is by design to catch issues with the actual Kof LSP server.

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (re-run on file changes)
npm run test:watch
```

## Test Files

- `lsp-integration.test.ts` - Integration tests that start the actual LSP server and send LSP protocol messages
- `util.test.ts` - Unit tests for utility functions

## Test Coverage

### LSP Integration Tests

1. **Kof Executable Detection**
   - Verifies the Kof executable can be found
   - Verifies `kof --version` command works

2. **LSP Server Startup**
   - Verifies the LSP server starts without crashing
   - Verifies the server stays running

3. **LSP Server Communication**
   - Sends actual LSP `initialize` request
   - Verifies the server responds correctly
   - Tests the LSP protocol communication

4. **LSP Server Capabilities**
   - Tests `shutdown` request
   - Tests `exit` request
   - Verifies graceful shutdown

## Timeout Configuration

Tests have a 30-second timeout configured in `jest.config.js` to allow time for the LSP server to start and respond.

## CI/CD Integration

When setting up CI/CD (e.g., GitHub Actions), ensure Kof is installed before running tests. Example:

```yaml
- name: Install Kof
  run: |
    # Add Kof installation steps here
    # This depends on how Kof is distributed

- name: Run tests
  run: npm test
```

## Adding New Tests

When adding new LSP features, add corresponding integration tests:

1. Create a new test file or add to `lsp-integration.test.ts`
2. Spawn the LSP server
3. Send the appropriate LSP request
4. Verify the response
5. Clean up by killing the server

## Debugging Failed Tests

If tests fail:

1. Check that Kof is installed: `kof --version`
2. Check the console output for specific error messages
3. Verify the LSP server is working by running `kof lsp` manually
4. Check that the Kof version is compatible with the extension
