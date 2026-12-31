import { getKofExecutable } from '../src/util';

describe('Util Functions', () => {
  describe('getKofExecutable', () => {
    it('should return a non-empty string', () => {
      const kofPath = getKofExecutable();
      expect(kofPath).toBeTruthy();
      expect(typeof kofPath).toBe('string');
      expect(kofPath.length).toBeGreaterThan(0);
    });

    it('should return a valid path format', () => {
      const kofPath = getKofExecutable();
      // On Windows, should be either 'kof' or a full path with .exe
      // On Unix, should be either 'kof' or a full path
      expect(kofPath).toMatch(/^(kof|.+[\\/]kof(\.exe)?)$/);
    });
  });
});
