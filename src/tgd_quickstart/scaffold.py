"""Scaffold engine for tgd-quickstart."""

import os
import subprocess
import sys
from datetime import date
from pathlib import Path

from . import templates
from .config import ScaffoldConfig


def create_project(config: ScaffoldConfig) -> None:
    """Create a new tGD-powered project at the given path.

    Args:
        config: Scaffold configuration with project details.

    Raises:
        FileExistsError: If the target path exists and --force is not set.
    """
    target = Path(config.project_name).resolve()
    
    # Handle existing paths
    if target.exists():
        if not config.force:
            raise FileExistsError(
                f"Path already exists: {target}\n"
                f"Use --force to overwrite."
            )
        # In force mode, we still don't delete — we overwrite individual files
    else:
        target.mkdir(parents=True, exist_ok=True)
    
    description = config.description or templates.DEFAULT_DESCRIPTION
    
    # Create directory structure
    dirs = ["skills", "commands", "docs"]
    for dir_name in dirs:
        (target / dir_name).mkdir(parents=True, exist_ok=True)
        # Add .gitkeep to empty directories
        (target / dir_name / ".gitkeep").write_text("")
    
    # Write files
    files = {
        "AGENTS.md": templates.AGENTS_TEMPLATE.format(
            description=description,
        ),
        "README.md": templates.README_TEMPLATE.format(
            project_name=target.name,
            description=description,
        ),
        ".gitignore": templates.GITIGNORE_TEMPLATE,
        ".tgd-version": templates.TGD_VERSION_TEMPLATE.format(
            date=date.today().isoformat(),
        ),
    }
    
    for filename, content in files.items():
        filepath = target / filename
        filepath.write_text(content)
    
    # Initialize git if requested
    if not config.no_git:
        _init_git(target, config)
    
    print(f"✅ Created tGD project: {target}")
    print(f"   📁 skills/    — Agent skills")
    print(f"   📁 commands/  — Slash commands")
    print(f"   📁 docs/      — Documentation")
    print(f"   📄 AGENTS.md  — Agent instructions")
    print(f"   📄 README.md  — Project readme")
    print(f"   📄 .gitignore — Git ignore rules")
    print(f"   📄 .tgd-version — Version marker")
    if not config.no_git:
        print(f"   🔧 Git repository initialized")


def _init_git(target: Path, config: ScaffoldConfig) -> None:
    """Initialize a git repository in the target directory."""
    try:
        subprocess.run(
            ["git", "init"],
            cwd=str(target),
            capture_output=True,
            check=True,
        )
        
        if not config.no_init:
            subprocess.run(
                ["git", "add", "-A"],
                cwd=str(target),
                capture_output=True,
                check=True,
            )
            msg = f"Initial commit: scaffold {target.name} tGD project"
            subprocess.run(
                ["git", "commit", "-m", msg, "--allow-empty"],
                cwd=str(target),
                capture_output=True,
                check=True,
            )
    except subprocess.CalledProcessError as e:
        print(f"⚠️  Git init warning: {e.stderr.decode() if e.stderr else str(e)}", file=sys.stderr)
