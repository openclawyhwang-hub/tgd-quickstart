# SPEC: tgd-quickstart

## Tech Stack
- **Language:** Python 3.10+ (standard library only — no dependencies)
- **CLI Framework:** argparse (stdlib)
- **Testing:** pytest (single dev dependency)
- **Formatting:** ruff (optional, for development)

## Architecture

```
tgd-quickstart/
├── src/tgd_quickstart/
│   ├── __init__.py
│   ├── __main__.py          # Entry point: python -m tgd_quickstart
│   ├── cli.py               # Argument parsing and CLI dispatch
│   ├── scaffold.py          # Project generation logic
│   ├── templates.py         # Template file content (AGENTS.md, gitignore, etc.)
│   └── config.py            # Defaults and constants
├── tests/
│   ├── __init__.py
│   ├── test_cli.py          # CLI argument tests
│   └── test_scaffold.py     # Scaffold generation tests
├── README.md
├── pyproject.toml           # Project metadata + entry point
└── .gitignore
```

## CLI Commands

```bash
# Create a new project
tgd-quickstart my-project
tgd-quickstart /path/to/my-project

# Interactive mode (prompts for missing info)
tgd-quickstart

# With options
tgd-quickstart my-project --description "My tGD project" --no-git --no-init

# Help
tgd-quickstart --help
tgd-quickstart --version
```

## Key Components

### 1. CLI Layer (`cli.py`)
- `argparse`-based argument parsing
- Subcommands: `new` (default), or direct positional arg
- Options: `--description`, `--no-git`, `--no-init`, `--force`
- Version flag

### 2. Scaffold Engine (`scaffold.py`)
- `create_project(path, name, description, opts)` — main entry point
- Creates directories: `skills/`, `commands/`, `docs/`, `.claude/`, `.gemini/`, `.opencode/`
- Writes files: `AGENTS.md`, `README.md`, `.gitignore`, `.tgd-version`
- Optionally runs `git init` + initial commit
- Validates path before creating (checks for existing files)

### 3. Templates (`templates.py`)
- `AGENTS_TEMPLATE` — based on tGD's AGENTS.md, adapted for the new project
- `README_TEMPLATE` — standard README with badges
- `GITIGNORE_TEMPLATE` — Python + macOS + editor ignores
- `TGD_VERSION_TEMPLATE` — date-stamped version file

## Testing Strategy

| Test Level | Coverage | Tool |
|-----------|----------|------|
| Unit | CLI argument parsing, template rendering, path validation | pytest |
| Integration | Full scaffold creation in temp directory, git init verification | pytest + tmp_path |
| End-to-End | Running `tgd-quickstart` via subprocess | pytest + subprocess |

### Key Tests
- `test_create_project_creates_files`: Verify all expected files exist
- `test_create_project_respects_no_git`: Verify --no-git skips git init
- `test_create_project_existing_path`: Verify error on non-empty dir
- `test_create_project_force_overwrite`: Verify --force overwrites
- `test_templates_render_complete`: Verify templates produce valid output
- `test_cli_help_prints_usage`: Verify --help works
- `test_cli_version_prints_version`: Verify --version works
- `test_generated_agents_md`: Verify AGENTS.md has expected sections
- `test_generated_gitignore`: Verify .gitignore has expected patterns

## Boundaries

### Always
- Run tests before commits: `pytest tests/ -q`
- Validate paths before creating files
- Generate valid AGENTS.md with all required sections
- Use `tmp_path` for all file-system tests (never write to real dirs)

### Ask First
- Adding external dependencies (stdlib only for v1)
- Changing the scaffold directory structure
- Modifying the tGD AGENTS.md template format

### Never
- Write files outside the target project directory
- Overwrite existing files without `--force`
- Execute arbitrary code from user input
- Create projects in system directories without explicit permission

## Open Questions
- Should we support `--template` for different project types (CLI, library, web app)?
- Should the generated AGENTS.md reference all 28 skills or a minimal subset?

## Sign-off
- [ ] **PM**: _Pending_
- [ ] **DEV**: _Pending_
- [ ] **QA**: _Pending_
