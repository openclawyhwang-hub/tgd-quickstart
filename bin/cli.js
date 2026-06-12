#!/usr/bin/env node

import { Command } from 'commander';
import { initProject } from '../dist/commands/init.js';
import { validateProjectName } from '../dist/utils/validators.js';
import { Logger } from '../dist/utils/logger.js';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const log = new Logger('tgd-quickstart');

// Read version from package.json
const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf-8'));

const program = new Command();

program
  .name('tgd-quickstart')
  .description('Scaffold a new tGD (test-Driven Development Governance) project')
  .version(pkg.version);

program
  .command('init')
  .description('Initialize a new tGD project')
  .argument('[name]', 'Project directory name (kebab-case)')
  .option('-d, --description <desc>', 'Project description')
  .option('--skip-git', 'Skip git initialization')
  .option('-f, --force', 'Overwrite existing directory')
  .action((name, options) => {
    // If no name provided
    if (!name) {
      log.error('Project name is required. Usage: tgd-quickstart init <project-name>');
      log.info('Example: tgd-quickstart init my-tgd-project');
      process.exit(1);
    }

    // Validate project name
    if (!validateProjectName(name)) {
      log.error(`Invalid project name: "${name}"`);
      log.info('Project name must be kebab-case (lowercase letters, digits, hyphens).');
      log.info('Examples: my-project, tgd-quickstart, hello-world');
      process.exit(1);
    }

    const projectPath = resolve(process.cwd(), name);

    initProject(projectPath, {
      projectName: name,
      description: options.description,
      skipGit: options.skipGit,
    });
  });

program.parse(process.argv);
