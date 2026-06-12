"""CLI argument parsing for tgd-quickstart."""

import argparse
import sys
from pathlib import Path

from .version import VERSION


def build_parser() -> argparse.ArgumentParser:
    """Build the argument parser."""
    parser = argparse.ArgumentParser(
        prog="tgd-quickstart",
        description="Scaffold a new tGD-powered project in seconds.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument(
        "project",
        nargs="?",
        help="Project name or path (e.g., my-project or /path/to/my-project)",
    )
    parser.add_argument(
        "--description",
        "-d",
        default="",
        help="Short description of the project",
    )
    parser.add_argument(
        "--no-git",
        action="store_true",
        help="Skip git repository initialization",
    )
    parser.add_argument(
        "--no-init",
        action="store_true",
        help="Skip initial commit after git init",
    )
    parser.add_argument(
        "--force",
        "-f",
        action="store_true",
        help="Overwrite existing files in target directory",
    )
    parser.add_argument(
        "--version",
        action="version",
        version=f"tgd-quickstart {VERSION}",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    """Main entry point."""
    parser = build_parser()
    args = parser.parse_args(argv)

    if not args.project:
        parser.print_help()
        return 0

    # TODO: Call scaffold logic
    print(f"✨ Creating tGD project at: {Path(args.project).resolve()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
