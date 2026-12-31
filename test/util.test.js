"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const util_1 = require("../src/util");
describe('Util Functions', () => {
    describe('getKofExecutable', () => {
        it('should return a non-empty string', () => {
            const kofPath = (0, util_1.getKofExecutable)();
            expect(kofPath).toBeTruthy();
            expect(typeof kofPath).toBe('string');
            expect(kofPath.length).toBeGreaterThan(0);
        });
        it('should return a valid path format', () => {
            const kofPath = (0, util_1.getKofExecutable)();
            // On Windows, should be either 'kof' or a full path with .exe
            // On Unix, should be either 'kof' or a full path
            expect(kofPath).toMatch(/^(kof|.+[\\/]kof(\.exe)?)$/);
        });
    });
});
//# sourceMappingURL=util.test.js.map