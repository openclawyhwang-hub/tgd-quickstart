import { describe, it, expect } from 'vitest';
import { generateAgentsMd } from '../../src/templates/agents-md.js';

describe('generateAgentsMd', () => {
  const ctx = {
    projectName: 'my-project',
    description: 'My awesome tGD project',
  };

  it('should include project name and description', () => {
    const result = generateAgentsMd(ctx);
    expect(result).toContain('# AGENTS.md');
    expect(result).toContain('my-project');
    expect(result).toContain('My awesome tGD project');
  });

  it('should include all 7 tGD lifecycle commands', () => {
    const result = generateAgentsMd(ctx);
    expect(result).toContain('/tgd-map');
    expect(result).toContain('/tgd-define');
    expect(result).toContain('/tgd-plan');
    expect(result).toContain('/tgd-develop');
    expect(result).toContain('/tgd-verify');
    expect(result).toContain('/tgd-review');
    expect(result).toContain('/tgd-ship');
  });

  it('should include skill-driven execution model section', () => {
    const result = generateAgentsMd(ctx);
    expect(result).toContain('skill-driven');
    expect(result).toContain('skills/');
  });
});
