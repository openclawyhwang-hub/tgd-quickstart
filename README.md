# tgd-quickstart

[![tGD](https://img.shields.io/badge/powered%20by-tGD-087cfc)](https://github.com/openclawyhwang-hub/tGD)
[![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-blue.svg)](https://www.python.org/downloads/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Scaffold a new tGD-powered project in seconds.**

`tgd-quickstart` creates the complete project structure for a tGD project — AGENTS.md, skills directory, commands, docs, git init — so you can start building with the tGD lifecycle immediately.

## Installation

```bash
pip install tgd-quickstart
```

Or run from source:

```bash
git clone https://github.com/openclawyhwang-hub/tgd-quickstart.git
cd tgd-quickstart
pip install -e .
```

## Usage

### Quick Start

```bash
# Create a new project
tgd-quickstart my-tgd-project

# Scaffold in current directory
tgd-quickstart .

# With a description
tgd-quickstart my-project --description "My awesome tGD project"
```

### Options

| Flag | Description |
|------|-------------|
| `--description`, `-d` | Short description of the project |
| `--no-git` | Skip git repository initialization |
| `--no-init` | Skip initial commit after git init |
| `--force`, `-f` | Overwrite existing files in target directory |
| `--version` | Show version information |
| `--help` | Show help message |

### Examples

```bash
# Create project without git
tgd-quickstart my-project --no-git

# Overwrite existing project
tgd-quickstart my-project --force

# Create with full metadata
tgd-quickstart my-project -d "A tGD-powered CLI tool" --no-init
```

## Generated Structure

```
my-tgd-project/
├── AGENTS.md          # Agent instructions (tGD lifecycle)
├── README.md          # Project readme with badges
├── .gitignore         # Python + macOS patterns
├── .tgd-version       # Version marker (date-stamped)
├── skills/            # AI agent skills directory
│   └── .gitkeep
├── commands/          # Slash commands directory
│   └── .gitkeep
└── docs/              # Documentation directory
    └── .gitkeep
```

## What is tGD?

tGD is a 7-phase development lifecycle framework for AI-assisted development:

1. **🗺️ MAP** — Understand the project
2. **📐 DEFINE** — Write PRD + SPEC
3. **📋 PLAN** — Break into tasks
4. **🔨 DEVELOP** — Build with TDD
5. **🔍 VERIFY** — Run all tests
6. **👀 REVIEW** — Code quality check
7. **🚢 SHIP** — Deploy with confidence

## Development

```bash
# Run tests
pytest tests/ -v

# Run from source
python -m tgd_quickstart my-project
```

## License

MIT
