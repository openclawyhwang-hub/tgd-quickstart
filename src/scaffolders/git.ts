import { execSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';

export function initGit(projectPath: string): boolean {
  if (fs.existsSync(path.join(projectPath, '.git'))) {
    return true; // already a git repo
  }
  try {
    execSync('git init', { cwd: projectPath, stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}
