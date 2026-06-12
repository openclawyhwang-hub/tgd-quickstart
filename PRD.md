# PRD: tgd-quickstart

## Executive Summary
A CLI tool that scaffolds a new tGD (test-Driven Development Governance) project in seconds — creating all boilerplate files, skills directory, command configurations, and AGENTS.md.

## Problem Statement
Starting a new tGD project requires manually creating 20+ files across multiple directories (skills/, agents/, commands/). This is tedious, error-prone, and inconsistent. Developers need a single command to bootstrap a fully structured tGD repository.

## Target Audience
- Developers starting a new tGD-governed project
- Teams adopting the tGD framework
- AI agents needing a standard tGD project structure

## Key Features
1. **`tgd-quickstart init <project-name>`** — Scaffold a complete tGD project
2. **Interactive prompts** — Project name, description, author, language preference
3. **Directory structure** — Creates all required directories
4. **AGENTS.md** — Generates the core AGENTS.md with tGD lifecycle commands
5. **Skill scaffolding** — Creates skills/ directory with sample skill structure
6. **Git initialization** — Optionally initializes git repo
7. **Platform commands** — Generates command files for Claude Code, OpenCode, Gemini CLI, Codex CLI

## Success Criteria
- `npx tgd-quickstart init my-project` creates a fully functional tGD project
- Generated project passes tGD verification checks
- All 4 platforms (Claude Code, OpenCode, Gemini CLI, Codex CLI) have command files
- Generated AGENTS.md is a valid tGD AGENTS.md

## Out of Scope
- Custom skill creation (use tgd-skill-scaffold for that)
- Documentation theme generation (use tgd-docs-theme)
- CI/CD pipeline setup (use tgd-ci-templates)
- Publishing to npm (that's part of shipping)

---
## Sign-off
- [ ] **PM**: Approved — YYYY-MM-DD — comment
