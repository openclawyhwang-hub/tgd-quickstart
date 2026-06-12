"""CLI argument parsing for tgd-quickstart."""

import argparse
import sys
from pathlib import Path

from .version import VERSION
from .config import ScaffoldConfig
from .scaffold import create_project


def build_parser() -> argparse.ArgumentParser:
    """Build the argument parser."""
    parser = argparse.ArgumentParser(
        prog="tgd-quickstart",
        description="Scaffold a new tGD-powered project in seconds.",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=(
            "Examples:\n"
            "  tgd-quickstart my-project          Create a new project\n"
            "  tgd-quickstart .                    Scaffold in current directory\n"
            "  tgd-quickstart ./foo --no-git       Skip git init\n"
            "  tgd-quickstart ./foo --force        Overwrite existing files\n"
        ),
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

    config = ScaffoldConfig(
        project_name=args.project,
        description=args.description,
        no_git=args.no_git,
        no_init=args.no_init,
        force=args.force,
    )

    try:
        create_project(config)
        return 0
    except FileExistsError as e:
        print(f"❌ {e}", file=sys.stderr)
        return 1
    except Exception as e:
        print(f"❌ Error: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
