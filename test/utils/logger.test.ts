import { describe, it, expect } from 'vitest';
import { Logger } from '../../src/utils/logger.js';

describe('Logger', () => {
  it('should create a logger with a prefix', () => {
    const logger = new Logger('test');
    expect(logger).toBeDefined();
    expect(logger.prefix).toBe('test');
  });

  it('should format messages with prefix', () => {
    const logger = new Logger('tgd');
    const msg = logger.format('info', 'hello');
    expect(msg).toContain('tgd');
    expect(msg).toContain('hello');
  });
});
