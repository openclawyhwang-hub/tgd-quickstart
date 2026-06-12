export interface TemplateContext {
  projectName: string;
  description: string;
  author?: string;
}

export function generateAgentsMd(ctx: TemplateContext): string {
  return `# AGENTS.md

# ${ctx.projectName}

${ctx.description}

## Repository Overview

A tGD-governed project using skill-driven development.

## OpenCode Integration

OpenCode uses a **skill-driven execution model** powered by the \`skill\` tool and this repository's \`skills/\` directory.

### Core Rules

- If a task matches a skill, you MUST invoke it
- Skills are located in \`skills/<skill-name>/SKILL.md\`
- Never implement directly if a skill applies
- Always follow the skill instructions exactly (do not partially apply them)

### Lifecycle Commands

This project supports 7 tGD lifecycle commands:

| Command | Phase | Description |
|---------|-------|-------------|
| \`/tgd-map\` | Map | Understand the codebase and context |
| \`/tgd-define\` | Define | Write PRD and SPEC |
| \`/tgd-plan\` | Plan | Break work into tasks |
| \`/tgd-develop\` | Develop | Implement with TDD |
| \`/tgd-verify\` | Verify | Run tests and verify |
| \`/tgd-review\` | Review | Code review and quality |
| \`/tgd-ship\` | Ship | Git, release, deploy |

### Verification Iron Law

**NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE.**

Before claiming any work is complete:
1. **RUN** the verification command
2. **READ** the full output
3. **SHOW** the output as evidence
4. **ONLY THEN** claim the result

## Human Roles & Sign-off Protocol

tGD has three human roles:
- **PM** — Product direction & acceptance
- **DEV** — Implementation quality
- **QA** — Test quality & coverage
`;
}
