import { describe, it, expect } from 'vitest';
import { validateProjectName } from '../../src/utils/validators.js';

describe('validateProjectName', () => {
  it('should accept valid kebab-case names', () => {
    expect(validateProjectName('my-project')).toBe(true);
    expect(validateProjectName('tgd-quickstart')).toBe(true);
    expect(validateProjectName('hello-world')).toBe(true);
  });

  it('should reject names with spaces', () => {
    expect(validateProjectName('my project')).toBe(false);
    expect(validateProjectName('hello world')).toBe(false);
  });

  it('should reject names with uppercase letters', () => {
    expect(validateProjectName('MyProject')).toBe(false);
    expect(validateProjectName('hello-World')).toBe(false);
  });

  it('should reject empty names', () => {
    expect(validateProjectName('')).toBe(false);
  });

  it('should reject names starting with dash', () => {
    expect(validateProjectName('-project')).toBe(false);
  });

  it('should reject names with special characters', () => {
    expect(validateProjectName('my@project')).toBe(false);
    expect(validateProjectName('my_project')).toBe(false);
  });
});
