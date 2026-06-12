# TASKS: tgd-quickstart

> 8 tasks, each 2-5 minutes, in dependency order.

---

### Task 1: Initialize project structure
- **Path**: `/Users/elon/dev/tgd-products/tgd-quickstart/`
- **What**: `npm init`, set up TypeScript config, install deps (commander, vitest, typescript, @types/node)
- **Verify**: `npm test` runs, `npx tsc --noEmit` passes with empty project

### Task 2: Logger utility
- **Path**: `src/utils/logger.ts`
- **What**: Simple console logger with colored output (success/info/warn/error icons)
- **Verify**: Import and call each level

### Task 3: Validators utility
- **Path**: `src/utils/validators.ts`
- **What**: Validate project name (kebab-case, no spaces), validate directory doesn't exist (unless --force)
- **Verify**: Tests pass for valid/invalid names

### Task 4: Template system — AGENTS.md
- **Path**: `src/templates/agents-md.ts`
- **What**: Generate AGENTS.md content with project name/description and all 7 tGD lifecycle commands
- **Verify**: Generated content contains all 7 command references

### Task 5: Template system — .gitignore + sample SKILL.md
- **Path**: `src/templates/`
- **What**: Generate .gitignore (node_modules, dist, .env) and sample SKILL.md with hello-world skill
- **Verify**: Generated files have correct content

### Task 6: Scaffolder — directory creation
- **Path**: `src/scaffolders/directory.ts`
- **What**: Create all required directories (skills/, .claude/commands/, .gemini/commands/, .opencode/commands/, .codex/commands/)
- **Verify**: Directories created under temp project path

### Task 7: Scaffolder — file generation + git init
- **Path**: `src/scaffolders/files.ts`, `src/scaffolders/git.ts`
- **What**: Generate all files from templates, optionally init git
- **Verify**: All expected files exist after scaffold

### Task 8: CLI init command + entry point
- **Path**: `src/commands/init.ts`, `bin/cli.js`
- **What**: Wire up Commander.js CLI, implement `init` command calling scaffolders
- **Verify**: `npx tgd-quickstart init test-project` creates a complete project

---
## Sign-off
- [ ] **DEV**: Approved — YYYY-MM-DD — comment
