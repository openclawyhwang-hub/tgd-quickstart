# PRD: tgd-quickstart

## Executive Summary
`tgd-quickstart` is a CLI tool that scaffolds a new tGD-powered project in seconds — creating the directory structure, AGENTS.md, skills directory, and git initialization so developers can start building with tGD immediately.

## Problem Statement
Setting up a new tGD project requires manually creating the directory structure, writing AGENTS.md from scratch, setting up skills/, configuring commands, and initializing git. This friction discourages adoption and wastes time on boilerplate.

## Target Audience
- Developers new to tGD who want to try it on a new project
- Experienced tGD users starting a new project who don't want to copy-paste boilerplate
- Teams adopting tGD as their standard development workflow

## Key Features
1. **Project Scaffolding** — Creates complete tGD project structure in one command
2. **Interactive Setup** — Asks project name, description, and optional features
3. **AGENTS.md Generation** — Generates a tailored AGENTS.md based on tGD standards
4. **Skills Directory** — Creates skills/ with .gitkeep and optional starter skills
5. **Commands Setup** — Sets up commands/ for slash command lifecycle
6. **.gitignore Generation** — Creates appropriate .gitignore for the project type
7. **Git Init** — Initializes git repository with optional initial commit
8. **Non-Destructive** — Safe to run in existing directories (won't overwrite files)

## Success Criteria
- `tgd-quickstart my-project` creates a fully functional tGD project in < 5 seconds
- `tgd-quickstart --help` shows clear usage documentation
- All generated files follow tGD conventions
- Project passes a `tgd-check` validation (future product)
- README.md includes badges, setup instructions, and usage examples

## Out of Scope
- Installing tGD itself (that's tgd-installer's job)
- Validating existing tGD projects (that's tgd-check's job)
- Visual UI or web dashboard
- Integration with package managers (pip, npm, homebrew) — v1 ships as a standalone script

## Sign-off
- [ ] **PM**: _Pending_
- [ ] **DEV**: _Pending_
- [ ] **QA**: _Pending_
