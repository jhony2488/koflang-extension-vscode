module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/test'],
  testMatch: ['**/*.test.ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
  ],
  moduleNameMapper: {
    '^vscode$': '<rootDir>/test/mocks/vscode.ts',
  },
  timeout: 30000, // 30 seconds timeout for LSP tests
  globals: {
    'ts-jest': {
      tsconfig: {
        tsconfig: '<rootDir>/tsconfig.test.json',
      },
    },
  },
};
