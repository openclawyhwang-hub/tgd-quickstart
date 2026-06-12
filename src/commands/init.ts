import * as fs from 'node:fs';
import * as path from 'node:path';
import { createDirectories } from '../scaffolders/directory.js';
import { scaffoldFiles } from '../scaffolders/files.js';
import { initGit } from '../scaffolders/git.js';
import { Logger } from '../utils/logger.js';
import type { TemplateContext } from '../templates/agents-md.js';

const log = new Logger('tgd-quickstart');

export interface InitOptions {
  projectName: string;
  description?: string;
  skipGit?: boolean;
}

export function initProject(projectPath: string, options: InitOptions): void {
  const ctx: TemplateContext = {
    projectName: options.projectName,
    description: options.description || `A tGD-governed project: ${options.projectName}`,
  };

  // Create project directory
  if (!fs.existsSync(projectPath)) {
    fs.mkdirSync(projectPath, { recursive: true });
    log.success(`Created project directory: ${projectPath}`);
  } else {
    log.info(`Using existing directory: ${projectPath}`);
  }

  // Create directory structure
  log.info('Creating directory structure...');
  createDirectories(projectPath);

  // Generate files
  log.info('Generating project files...');
  scaffoldFiles(projectPath, ctx);

  // Init git
  if (!options.skipGit) {
    log.info('Initializing git repository...');
    if (initGit(projectPath)) {
      log.success('Git repository initialized');
    } else {
      log.warn('Git initialization skipped (already a repo or git not available)');
    }
  }

  log.success(`Project "${options.projectName}" scaffolded successfully!`);
  log.info(`  cd ${projectPath}`);
  log.info('  Read AGENTS.md to get started with tGD lifecycle commands');
}
