import { spawn, ChildProcess } from 'child_process';
import { getKofExecutable } from '../src/util';

describe('Kof LSP Integration Tests', () => {
  let lspProcess: ChildProcess;

  afterEach(() => {
    if (lspProcess) {
      lspProcess.kill();
    }
  });

  describe('Kof Executable Detection', () => {
    it('should find kof executable path', () => {
      const kofPath = getKofExecutable();
      expect(kofPath).toBeTruthy();
      expect(typeof kofPath).toBe('string');
    });

    it('should execute kof --version command', async () => {
      const kofPath = getKofExecutable();
      const process = spawn(kofPath, ['--version'], { shell: true });

      let stdout = '';
      let stderr = '';

      process.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      process.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      const exitCode = await new Promise<number>((resolve) => {
        process.on('close', (code) => resolve(code ?? -1));
      });

      expect(exitCode).toBe(0);
      expect(stdout.length).toBeGreaterThan(0);
      console.log('Kof version:', stdout.trim());
    });
  });

  describe('LSP Server Startup', () => {
    it('should start LSP server without crashing', (done) => {
      const kofPath = getKofExecutable();
      lspProcess = spawn(kofPath, ['lsp'], { shell: true });

      let started = false;

      // Give the server a moment to start
      setTimeout(() => {
        if (!lspProcess.killed && lspProcess.pid) {
          started = true;
          lspProcess.kill();
          done();
        } else {
          done(new Error('LSP server failed to start'));
        }
      }, 2000);

      lspProcess.on('error', (err) => {
        done(err);
      });

      lspProcess.on('exit', (code) => {
        if (!started) {
          done(new Error(`LSP server exited with code ${code}`));
        }
      });
    }, 5000);
  });

  describe('LSP Server Communication', () => {
    it('should respond to initialize request', (done) => {
      const kofPath = getKofExecutable();
      lspProcess = spawn(kofPath, ['lsp'], { shell: true });

      let responseReceived = false;

      // Listen for stdout
      if (lspProcess.stdout) {
        lspProcess.stdout.on('data', (data) => {
          const output = data.toString();
          console.log('LSP Output:', output);

          try {
            // LSP responses are typically JSON objects
            if (output.includes('result') || output.includes('error')) {
              responseReceived = true;
              lspProcess.kill();
              done();
            }
          } catch (e) {
            // Ignore JSON parse errors for partial data
          }
        });
      }

      if (lspProcess.stderr) {
        lspProcess.stderr.on('data', (data) => {
          console.error('LSP Error:', data.toString());
        });
      }

      // Wait a moment for server to be ready
      setTimeout(() => {
        // Send LSP initialize request
        const initializeRequest = {
          jsonrpc: '2.0',
          id: 1,
          method: 'initialize',
          params: {
            processId: process.pid,
            rootUri: null,
            capabilities: {
              textDocument: {
                hover: { contentFormat: ['plaintext', 'markdown'] },
                completion: {
                  completionItem: {
                    documentationFormat: ['plaintext', 'markdown'],
                  },
                },
              },
            },
          },
        };

        try {
          if (lspProcess.stdin) {
            const json = JSON.stringify(initializeRequest);
            const frame = `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}`;
            lspProcess.stdin?.write(frame);
          }
        } catch (e) {
          done(e);
        }
      }, 1000);

      // Timeout after 10 seconds
      setTimeout(() => {
        if (!responseReceived) {
          lspProcess.kill();
          done(new Error('Timeout waiting for LSP response'));
        }
      }, 10000);
    }, 15000);
  });

  describe('LSP Server Capabilities', () => {
    it('should handle shutdown request', (done) => {
      const kofPath = getKofExecutable();
      lspProcess = spawn(kofPath, ['lsp'], { shell: true });

      let responseReceived = false;

      if (lspProcess.stdout) {
        lspProcess.stdout.on('data', (data) => {
          const output = data.toString();
          if (output.includes('result')) {
            responseReceived = true;
          }
        });
      }

      setTimeout(() => {
        // Send shutdown request
        const shutdownRequest = {
          jsonrpc: '2.0',
          id: 2,
          method: 'shutdown',
          params: {},
        };

        try {
          if (lspProcess.stdin) {
            const json = JSON.stringify(shutdownRequest);
            const frame = `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}`;
            lspProcess.stdin.write(frame);

            // Send exit request after shutdown
            setTimeout(() => {
              const exitRequest = {
                jsonrpc: '2.0',
                method: 'exit',
              };
              if (lspProcess.stdin) {
                const json = JSON.stringify(exitRequest);
                const frame = `Content-Length: ${Buffer.byteLength(json, 'utf8')}\r\n\r\n${json}`;
                lspProcess.stdin.write(frame);
              }
            }, 500);
          }
        } catch (e) {
          done(e);
        }
      }, 1000);

      setTimeout(() => {
        if (responseReceived) {
          done();
        } else {
          lspProcess.kill();
          done(new Error('Shutdown request not acknowledged'));
        }
      }, 5000);
    }, 8000);
  });
});
