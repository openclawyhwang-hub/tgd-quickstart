"""Tests for tgd-quickstart CLI."""

import subprocess
import sys
from pathlib import Path


def test_version():
    """Ensure --version returns the expected version string."""
    result = subprocess.run(
        [sys.executable, "-m", "tgd_quickstart", "--version"],
        capture_output=True,
        text=True,
        cwd=str(Path(__file__).resolve().parent.parent),
    )
    assert result.returncode == 0
    assert "tgd-quickstart" in result.stdout
    assert "0.1.0" in result.stdout


def test_help():
    """Ensure --help prints usage information."""
    result = subprocess.run(
        [sys.executable, "-m", "tgd_quickstart", "--help"],
        capture_output=True,
        text=True,
        cwd=str(Path(__file__).resolve().parent.parent),
    )
    assert result.returncode == 0
    assert "usage:" in result.stdout
    assert "positional arguments" in result.stdout or "positional" in result.stdout
