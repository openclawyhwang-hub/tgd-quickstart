"""Tests for tgd-quickstart scaffold engine."""

import os
import subprocess
import sys
from pathlib import Path


def test_scaffold_creates_project(tmp_path):
    """Scaffold creates all expected directories and files."""
    project_dir = tmp_path / "my-tgd-project"
    result = subprocess.run(
        [sys.executable, "-m", "tgd_quickstart", str(project_dir)],
        capture_output=True,
        text=True,
        cwd=str(tmp_path),
    )
    assert result.returncode == 0, f"stderr: {result.stderr}"
    
    # Check directory structure
    assert project_dir.exists()
    assert (project_dir / "skills").is_dir()
    assert (project_dir / "commands").is_dir()
    assert (project_dir / "docs").is_dir()
    
    # Check files
    assert (project_dir / "AGENTS.md").is_file()
    assert (project_dir / "README.md").is_file()
    assert (project_dir / ".gitignore").is_file()
    assert (project_dir / ".tgd-version").is_file()
    
    # Check AGENTS.md content
    agents_content = (project_dir / "AGENTS.md").read_text()
    assert "# AGENTS.md" in agents_content
    assert "tGD" in agents_content


def test_scaffold_respects_no_git(tmp_path):
    """--no-git skips git initialization."""
    project_dir = tmp_path / "no-git-project"
    result = subprocess.run(
        [sys.executable, "-m", "tgd_quickstart", str(project_dir), "--no-git"],
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0
    assert not (project_dir / ".git").exists()


def test_scaffold_with_description(tmp_path):
    """--description sets the README description."""
    project_dir = tmp_path / "desc-project"
    result = subprocess.run(
        [sys.executable, "-m", "tgd_quickstart", str(project_dir), "--description", "My awesome project"],
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0
    readme = (project_dir / "README.md").read_text()
    assert "My awesome project" in readme


def test_scaffold_with_git_init(tmp_path):
    """Default behavior initializes git."""
    project_dir = tmp_path / "git-project"
    result = subprocess.run(
        [sys.executable, "-m", "tgd_quickstart", str(project_dir)],
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0
    assert (project_dir / ".git").is_dir()


def test_scaffold_existing_path_force(tmp_path):
    """--force overwrites files in existing directory."""
    project_dir = tmp_path / "existing"
    project_dir.mkdir()
    (project_dir / "README.md").write_text("old content")
    
    result = subprocess.run(
        [sys.executable, "-m", "tgd_quickstart", str(project_dir), "--force"],
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0
    readme = (project_dir / "README.md").read_text()
    assert "old content" not in readme
    assert "#" in readme  # Should be the template now
