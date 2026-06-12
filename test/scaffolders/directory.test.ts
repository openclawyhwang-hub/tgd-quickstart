import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, existsSync, rmSync } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { createDirectories } from '../../src/scaffolders/directory.js';

describe('createDirectories', () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = mkdtempSync(join(tmpdir(), 'tgd-test-'));
  });

  afterEach(() => {
    rmSync(tmpDir, { recursive: true, force: true });
  });

  it('should create all required directories', () => {
    createDirectories(tmpDir);

    const expectedDirs = [
      'skills',
      '.claude/commands',
      '.gemini/commands',
      '.opencode/commands',
      '.codex/commands',
    ];

    for (const dir of expectedDirs) {
      expect(existsSync(join(tmpDir, dir))).toBe(true);
    }
  });

  it('should not throw if directories already exist', () => {
    createDirectories(tmpDir);
    createDirectories(tmpDir); // second call should not throw
    expect(existsSync(join(tmpDir, 'skills'))).toBe(true);
  });
});
