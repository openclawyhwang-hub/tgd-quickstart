# SPEC: tgd-quickstart

## Tech Stack
- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **CLI Framework**: Commander.js (for argument parsing)
- **Templating**: Native Node.js (fs, path) — no template engine dependency
- **Package Manager**: npm / pnpm compatible
- **Testing**: Vitest
- **Linting**: ESLint + Prettier

## Architecture

```
tgd-quickstart/
├── bin/
│   └── cli.js              # Entry point (shebang)
├── src/
│   ├── commands/
│   │   └── init.ts          # init command implementation
│   ├── templates/
│   │   ├── agents.md.ts     # AGENTS.md template
│   │   ├── gitignore.ts     # .gitignore template
│   │   └── skill-md.ts      # Sample SKILL.md template
│   ├── scaffolders/
│   │   ├── directory.ts     # Directory structure creation
│   │   ├── files.ts         # File generation from templates
│   │   └── git.ts           # Git initialization
│   └── utils/
│       ├── logger.ts        # Console output formatting
│       └── validators.ts    # Input validation
├── test/
│   ├── commands/
│   │   └── init.test.ts
│   └── scaffolders/
│       └── files.test.ts
├── package.json
├── tsconfig.json
└── README.md
```

## CLI Commands

### `tgd-quickstart init [name]`

Initialize a new tGD project.

**Arguments:**
- `name` (optional) — Project directory name. If omitted, prompts interactively.

**Options:**
- `--description <desc>` — Project description
- `--author <author>` — Project author
- `--skip-git` — Skip git initialization
- `--force` — Overwrite existing directory
- `--template <type>` — Template type (default: `standard`, options: `standard`, `minimal`)

**Output:**
```
📁 my-project/
├── AGENTS.md
├── .gitignore
├── skills/
│   └── hello-world/
│       └── SKILL.md
├── .claude/
│   └── commands/
│       └── tgd-map.md
│       └── tgd-define.md
│       └── tgd-plan.md
│       └── tgd-develop.md
│       └── tgd-verify.md
│       └── tgd-review.md
│       └── tgd-ship.md
├── .gemini/
│   └── commands/
│       └── ...
├── .opencode/
│   └── commands/
│       └── ...
├── .codex/
│   └── commands/
│       └── ...
```

## Key Components

### Template System
Templates are pure TypeScript functions that return strings. No external template engine. Each template takes a `TemplateContext` and interpolates values directly.

### Scaffolder Pipeline
1. Validate inputs → 2. Create directories → 3. Generate files → 4. Init git (optional) → 5. Print success

## Testing Strategy
- **Unit tests**: Each template function tested with various inputs
- **Integration tests**: `init` command creates a complete project, verified with fs operations
- **Snapshot tests**: Generated AGENTS.md content matches expected structure
- **No mocking of fs**: Use temp directories for real file operations

---
## Sign-off
- [ ] **DEV**: Approved — YYYY-MM-DD — comment
