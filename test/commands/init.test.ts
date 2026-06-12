import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { initProject } from '../../src/commands/init.js';

describe('initProject', () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = mkdtempSync(join(tmpdir(), 'tgd-test-'));
  });

  afterEach(() => {
    rmSync(tmpDir, { recursive: true, force: true });
  });

  it('should scaffold a complete project', () => {
    const projectDir = join(tmpDir, 'my-tgd-project');
    initProject(projectDir, { projectName: 'my-tgd-project', description: 'Test project' });

    // Check core files exist
    expect(existsSync(join(projectDir, 'AGENTS.md'))).toBe(true);
    expect(existsSync(join(projectDir, '.gitignore'))).toBe(true);

    // Check directories exist
    expect(existsSync(join(projectDir, 'skills', 'hello-world', 'SKILL.md'))).toBe(true);

    // Check platform command files
    const platforms = ['.claude', '.gemini', '.opencode', '.codex'];
    for (const p of platforms) {
      expect(existsSync(join(projectDir, p, 'commands', 'tgd-map.md'))).toBe(true);
      expect(existsSync(join(projectDir, p, 'commands', 'tgd-ship.md'))).toBe(true);
    }

    // Check git init
    expect(existsSync(join(projectDir, '.git'))).toBe(true);
  });
});
