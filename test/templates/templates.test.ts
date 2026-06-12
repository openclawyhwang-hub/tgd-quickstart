import { describe, it, expect } from 'vitest';
import { generateGitignore } from '../../src/templates/gitignore.js';
import { generateSampleSkillMd } from '../../src/templates/skill-md.js';

describe('generateGitignore', () => {
  it('should include node_modules', () => {
    expect(generateGitignore()).toContain('node_modules');
  });

  it('should include dist', () => {
    expect(generateGitignore()).toContain('dist');
  });

  it('should include .env', () => {
    expect(generateGitignore()).toContain('.env');
  });
});

describe('generateSampleSkillMd', () => {
  it('should include skill name', () => {
    const result = generateSampleSkillMd();
    expect(result).toContain('name: hello-world');
    expect(result).toContain('# Hello World');
  });

  it('should include usage section', () => {
    const result = generateSampleSkillMd();
    expect(result).toContain('Usage');
    expect(result).toContain('bash');
  });
});
