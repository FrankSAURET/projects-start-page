import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

/**
 * Which projects are open in any VS Code window. VS Code has no API for this, so every window
 * running the extension leaves a small file, named after its extension host's process id, in a
 * folder they all share. No vscode import, so this runs in Node tests.
 */
export class OpenWindows {
    private readonly ownFile: string;
    private watcher: fs.FSWatcher | undefined;
    private timer: NodeJS.Timeout | undefined;

    constructor(private readonly dir: string, pid: number = process.pid) {
        this.ownFile = path.join(dir, `${pid}.json`);
    }

    /** Records what this window has open; an empty window leaves no file. Never throws. */
    announce(uris: string[]): void {
        try {
            if (uris.length === 0) {
                fs.rmSync(this.ownFile, { force: true });
                return;
            }
            fs.mkdirSync(this.dir, { recursive: true });
            fs.writeFileSync(this.ownFile, JSON.stringify(uris));
        } catch (error) {
            console.error('Failed to record the open project:', error);
        }
    }

    /** Keys (see uriKey) of everything open in a live window. Files left by a crash are removed. */
    openKeys(): Set<string> {
        const keys = new Set<string>();
        for (const name of this.files()) {
            const file = path.join(this.dir, name);
            try {
                if (!isLive(Number(name.slice(0, -'.json'.length)), fs.statSync(file).mtimeMs)) {
                    fs.rmSync(file, { force: true });
                    continue;
                }
                const uris: unknown = JSON.parse(fs.readFileSync(file, 'utf8'));
                if (Array.isArray(uris)) {
                    uris.forEach(uri => keys.add(uriKey(String(uri))));
                }
            } catch {
                // Being written or just removed by its window: the watcher reports the final state
            }
        }
        return keys;
    }

    /** Calls back, once per burst of changes, when a window opens or closes a project. */
    watch(onChanged: () => void): void {
        try {
            fs.mkdirSync(this.dir, { recursive: true });
            this.watcher = fs.watch(this.dir, () => {
                clearTimeout(this.timer);
                this.timer = setTimeout(onChanged, 200);
            });
            this.watcher.on('error', () => this.watcher?.close());
        } catch (error) {
            console.error('Failed to watch the open projects:', error); // still refreshed when the page is shown
        }
    }

    dispose(): void {
        clearTimeout(this.timer);
        this.watcher?.close();
        this.announce([]);
    }

    private files(): string[] {
        try {
            return fs.readdirSync(this.dir).filter(name => /^\d+\.json$/.test(name));
        } catch {
            return [];
        }
    }
}

/** Comparable form of a URI: Windows and macOS paths ignore case. */
export function uriKey(uri: string, platform: string = process.platform): string {
    const key = uri.length > 1 ? uri.replace(/\/+$/, '') : uri;
    return uri.startsWith('file:') && platform !== 'linux' ? key.toLowerCase() : key;
}

/** The process still runs, and the file is not from before the last boot (process ids get reused). */
function isLive(pid: number, writtenAt: number): boolean {
    if (writtenAt < Date.now() - os.uptime() * 1000) {
        return false;
    }
    try {
        process.kill(pid, 0); // signal 0 only checks that the process exists
        return true;
    } catch (error) {
        return (error as NodeJS.ErrnoException).code === 'EPERM';
    }
}
