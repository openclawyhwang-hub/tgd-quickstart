import * as fs from 'node:fs';
import * as path from 'node:path';

const REQUIRED_DIRS = [
  'skills',
  '.claude/commands',
  '.gemini/commands',
  '.opencode/commands',
  '.codex/commands',
];

export function createDirectories(projectPath: string): void {
  for (const dir of REQUIRED_DIRS) {
    const fullPath = path.join(projectPath, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  }
}
