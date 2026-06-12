import * as fs from 'node:fs';
import * as path from 'node:path';
import { generateAgentsMd, type TemplateContext } from '../templates/agents-md.js';
import { generateGitignore } from '../templates/gitignore.js';
import { generateSampleSkillMd } from '../templates/skill-md.js';

const PLATFORMS = ['.claude', '.gemini', '.opencode', '.codex'];

/** Lifecycle phases for which we generate platform command files */
const PHASES = ['map', 'define', 'plan', 'develop', 'verify', 'review', 'ship'];

function generateCommandMd(phase: string): string {
  const phaseUpper = phase.toUpperCase();
  return `# /tgd-${phase}

Run the ${phaseUpper} phase of the tGD lifecycle.

## Description

Executes the ${phase} phase pipeline for this tGD-governed project.

## Usage

\`\`\`
/tgd-${phase}
\`\`\`

## See Also

- AGENTS.md for full lifecycle documentation
- skills/ directory for available skills
`;
}

export function scaffoldFiles(projectPath: string, ctx: TemplateContext): void {
  // AGENTS.md
  fs.writeFileSync(path.join(projectPath, 'AGENTS.md'), generateAgentsMd(ctx));

  // .gitignore
  fs.writeFileSync(path.join(projectPath, '.gitignore'), generateGitignore());

  // Sample skill
  const skillDir = path.join(projectPath, 'skills', 'hello-world');
  fs.mkdirSync(skillDir, { recursive: true });
  fs.writeFileSync(path.join(skillDir, 'SKILL.md'), generateSampleSkillMd());

  // Platform command files
  for (const platform of PLATFORMS) {
    const cmdDir = path.join(projectPath, platform, 'commands');
    fs.mkdirSync(cmdDir, { recursive: true });
    for (const phase of PHASES) {
      fs.writeFileSync(path.join(cmdDir, `tgd-${phase}.md`), generateCommandMd(phase));
    }
  }
}
