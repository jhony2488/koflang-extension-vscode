import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

/**
 * Finds the kof executable in the system PATH or common installation locations
 */
export function getKofExecutable(): string {
    // Check if kof is in PATH
    if (isCommandAvailable('kof')) {
        return 'kof';
    }

    // Check common installation locations based on OS
    const platform = os.platform();
    const homeDir = os.homedir();

    const possiblePaths: string[] = [];

    if (platform === 'win32') {
        // Windows common locations
        possiblePaths.push(
            path.join(homeDir, 'kof', 'kof-*-windows-x86_64', 'kof-*-windows-x86_64', 'bin', 'kof.exe'),
            path.join(homeDir, 'kof', 'kof-*-windows-x86_64', 'bin', 'kof.exe'),
            path.join('C:', 'kof', 'bin', 'kof.exe')
        );
    } else if (platform === 'darwin') {
        // macOS common locations
        possiblePaths.push(
            path.join(homeDir, 'kof', 'kof-*-macos-arm64', 'bin', 'kof'),
            path.join(homeDir, 'kof', 'kof-*-macos-x86_64', 'bin', 'kof'),
            path.join('/usr', 'local', 'bin', 'kof')
        );
    } else {
        // Linux common locations
        possiblePaths.push(
            path.join(homeDir, 'kof', 'kof-*-linux-x86_64', 'bin', 'kof'),
            path.join('/usr', 'local', 'bin', 'kof'),
            path.join('/usr', 'bin', 'kof')
        );
    }

    // Try each possible path
    for (const possiblePath of possiblePaths) {
        // Handle wildcards by checking if directory exists and finding the actual file
        if (possiblePath.includes('*')) {
            const dir = path.dirname(possiblePath);
            if (fs.existsSync(dir)) {
                const files = fs.readdirSync(dir);
                const pattern = path.basename(possiblePath).replace(/\*/g, '.*');
                const regex = new RegExp(pattern);
                const match = files.find((f: string) => regex.test(f));
                if (match) {
                    const fullPath = path.join(dir, match);
                    if (fs.existsSync(fullPath)) {
                        return fullPath;
                    }
                }
            }
        } else if (fs.existsSync(possiblePath)) {
            return possiblePath;
        }
    }

    // Fallback to 'kof' - will fail if not in PATH but provides clear error
    return 'kof';
}

/**
 * Checks if a command is available in the system PATH
 */
function isCommandAvailable(command: string): boolean {
    const platform = os.platform();
    const paths = process.env.PATH?.split(platform === 'win32' ? ';' : ':') || [];

    for (const p of paths) {
        const cmdPath = platform === 'win32' ? path.join(p, `${command}.exe`) : path.join(p, command);
        if (fs.existsSync(cmdPath)) {
            return true;
        }
    }

    return false;
}
