"""Configuration defaults for tgd-quickstart."""

from datetime import date
from dataclasses import dataclass, field


@dataclass
class ScaffoldConfig:
    """Configuration for project scaffolding."""
    project_name: str = ""
    description: str = ""
    no_git: bool = False
    no_init: bool = False
    force: bool = False

    @property
    def project_path(self) -> str:
        """The directory name is the project name."""
        return self.project_name

    @property
    def today(self) -> str:
        """Today's date in ISO format."""
        return date.today().isoformat()
