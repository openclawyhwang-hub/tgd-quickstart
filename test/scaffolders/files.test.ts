import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { scaffoldFiles } from '../../src/scaffolders/files.js';
import { initGit } from '../../src/scaffolders/git.js';

describe('scaffoldFiles', () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = mkdtempSync(join(tmpdir(), 'tgd-test-'));
  });

  afterEach(() => {
    rmSync(tmpDir, { recursive: true, force: true });
  });

  it('should create AGENTS.md', () => {
    scaffoldFiles(tmpDir, { projectName: 'test-proj', description: 'Test' });
    const filePath = join(tmpDir, 'AGENTS.md');
    expect(existsSync(filePath)).toBe(true);
    const content = readFileSync(filePath, 'utf-8');
    expect(content).toContain('test-proj');
  });

  it('should create .gitignore', () => {
    scaffoldFiles(tmpDir, { projectName: 'test', description: 'Test' });
    expect(existsSync(join(tmpDir, '.gitignore'))).toBe(true);
  });

  it('should create sample SKILL.md', () => {
    scaffoldFiles(tmpDir, { projectName: 'test', description: 'Test' });
    const skillPath = join(tmpDir, 'skills', 'hello-world', 'SKILL.md');
    expect(existsSync(skillPath)).toBe(true);
  });

  it('should create platform command files', () => {
    scaffoldFiles(tmpDir, { projectName: 'test', description: 'Test' });
    const platforms = ['.claude', '.gemini', '.opencode', '.codex'];
    for (const platform of platforms) {
      expect(existsSync(join(tmpDir, platform, 'commands', 'tgd-map.md'))).toBe(true);
    }
  });
});

describe('initGit', () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = mkdtempSync(join(tmpdir(), 'tgd-test-'));
  });

  afterEach(() => {
    rmSync(tmpDir, { recursive: true, force: true });
  });

  it('should initialize a git repository', () => {
    const result = initGit(tmpDir);
    expect(result).toBe(true);
    expect(existsSync(join(tmpDir, '.git'))).toBe(true);
  });
});
