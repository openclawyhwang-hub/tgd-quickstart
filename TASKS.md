# TASKS: tgd-quickstart

Implementation plan following dependency order.

---

## Phase 1: Foundation

### Task 1: Project Initialization + pyproject.toml
**Description:** Set up Python project structure with pyproject.toml, src layout, and package entry point.
- **Files:** `pyproject.toml`, `src/tgd_quickstart/__init__.py`, `src/tgd_quickstart/__main__.py`
- **Acceptance:** `python -m tgd_quickstart --version` prints version
- **Verify:** `python -m tgd_quickstart --version`

### Task 2: CLI Argument Parsing
**Description:** Implement argparse-based CLI with positional argument (project name), options (--description, --no-git, --no-init, --force, --version, --help).
- **Files:** `src/tgd_quickstart/cli.py`
- **Acceptance:** All CLI options parse correctly, `--help` shows usage
- **Verify:** `python -m tgd_quickstart --help`, test each flag

### Task 3: Template System
**Description:** Create template strings for AGENTS.md, README.md, .gitignore, .tgd-version. Implement template rendering with string substitution.
- **Files:** `src/tgd_quickstart/templates.py`, `src/tgd_quickstart/config.py`
- **Acceptance:** Templates contain all required sections and render with correct variables
- **Verify:** Import and check template content in tests

---

## Phase 2: Core Scaffolding

### Task 4: Scaffold Engine — Create Project
**Description:** Implement `create_project()` that creates directory structure and writes all template files. Handle path validation, existing path detection, and --force overwrite.
- **Files:** `src/tgd_quickstart/scaffold.py`
- **Acceptance:** Running scaffold creates all expected directories and files
- **Verify:** Tests with tmp_path

### Task 5: Scaffold Engine — Git Init
**Description:** After creating files, optionally run `git init` and create initial commit with descriptive message. Honor --no-git flag.
- **Files:** `src/tgd_quickstart/scaffold.py`
- **Acceptance:** With no --no-git, .git directory exists and `git log` shows initial commit
- **Verify:** `git rev-parse --git-dir` after scaffold

### Task 6: Scaffold Engine — Non-Interactive + Interactive Modes
**Description:** Support both `tgd-quickstart my-project` (non-interactive) and `tgd-quickstart` (with prompt for project name). Handle missing required args gracefully.
- **Files:** `src/tgd_quickstart/cli.py`, `src/tgd_quickstart/scaffold.py`
- **Acceptance:** Without args, prompts for project name; with args, runs silently
- **Verify:** Unit tests for both paths

---

## Phase 3: Testing

### Task 7: Unit Tests for CLI + Scaffold
**Description:** Write comprehensive tests covering CLI parsing, scaffold creation, template rendering, edge cases (existing dir, force overwrite, invalid paths).
- **Files:** `tests/`
- **Acceptance:** All tests pass with pytest
- **Verify:** `python -m pytest tests/ -v`

### Task 8: Integration / Subprocess Tests
**Description:** Write end-to-end test that runs `python -m tgd_quickstart` as a subprocess in a temp dir and verifies the output.
- **Files:** `tests/test_integration.py`
- **Acceptance:** Subprocess runs successfully and creates valid project
- **Verify:** `python -m pytest tests/ -v`

---

## Verification Checkpoints

### ✅ Checkpoint: Foundation (After Tasks 1-3)
- [ ] `python -m tgd_quickstart --version` prints version
- [ ] All CLI flags parse without error
- [ ] Templates contain all expected sections

### ✅ Checkpoint: Core (After Tasks 4-6)
- [ ] Scaffold creates project with all files in temp dir
- [ ] Git init works (or is skipped with --no-git)
- [ ] Interactive mode prompts for missing input

### ✅ Checkpoint: Complete (After All Tasks)
- [ ] `python -m pytest tests/ -v` — all pass
- [ ] End-to-end subprocess test passes
- [ ] `python -m tgd_quickstart test-project` creates working project

## Sign-off
- [ ] **DEV**: _Pending_
- [ ] **QA**: _Pending_
