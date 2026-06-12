"""Template strings for tgd-quickstart."""

AGENTS_TEMPLATE = """# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Repository Overview

{description}

## Lifecycle Commands

This project supports the tGD 7-phase lifecycle:

| Command | Phase | Description |
|---------|-------|-------------|
| `/tgd-map` | Map | Understand the project architecture |
| `/tgd-define` | Define | Write PRD + SPEC |
| `/tgd-plan` | Plan | Break into tasks |
| `/tgd-develop` | Develop | Build with TDD |
| `/tgd-verify` | Verify | Run all tests |
| `/tgd-review` | Review | Code quality check |
| `/tgd-ship` | Ship | Deploy with confidence |

## Execution Model

For every request:

1. Check if a skill applies
2. Follow the skill workflow strictly
3. Only proceed to implementation after required steps are complete
4. Verify before claiming completion

## Verification Iron Law

**NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE.**
"""

README_TEMPLATE = """# {project_name}

{description}

[![tGD](https://img.shields.io/badge/powered%20by-tGD-087cfc)](https://github.com/openclawyhwang-hub/tGD)

## Quick Start

```bash
# TODO: Add installation instructions
```

## Development

```bash
# TODO: Add development instructions
```

## License

MIT
"""

GITIGNORE_TEMPLATE = """# Python
__pycache__/
*.py[cod]
*$py.class
*.egg-info/
dist/
build/
.eggs/
*.egg
.venv/

# macOS
.DS_Store

# Editor
.vscode/
.idea/
*.swp
*.swo
*~

# Environment
.env
.env.*
*.log

# Project specific
node_modules/
"""

TGD_VERSION_TEMPLATE = "{date}\n"

DEFAULT_DESCRIPTION = "A tGD-powered project"
