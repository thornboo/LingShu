---
title: "Contributing Guide"
sidebar_label: "Contributing Guide"
---

# Contributing Guide

Thank you for your interest in the LingShu project! This document provides a complete contributing guide and development environment instructions.

> This document is the English version of the contributing guide.

## Table of Contents

- [Development Environment Setup](#development-environment-setup)
- [Project Architecture Overview](#project-architecture-overview)
- [Development Workflow](#development-workflow)
- [Code Standards](#code-standards)
- [Commit Conventions](#commit-conventions)
- [Pull Request Process](#pull-request-process)
- [Documentation Contributions](#documentation-contributions)
- [Issue and PR Templates](#issue-and-pr-templates)

---

## Development Environment Setup

### Prerequisites

- **Node.js** 20+ (see `package.json` engines field)
- **pnpm** 10.26+
- **Git** 2.20+
- **C/C++ Build Toolchain** (required for compiling the `node-pty` native dependency)

### Native Dependency Compilation

LingShu depends on `node-pty` (virtual terminal), which is a native C++ module that requires compilation. Please ensure the following build tools are installed:

**macOS:**
```bash
# Install Xcode Command Line Tools
xcode-select --install
```

**Windows:**
```bash
# Option 1: Use windows-build-tools
npm install -g windows-build-tools

# Option 2: Manual installation
# 1. Install Visual Studio Build Tools (select "C++ build tools" workload)
# 2. Install Python 3.x
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install build-essential python3 libx11-dev libxkbfile-dev
```

**Linux (Fedora/RHEL):**
```bash
sudo dnf groupinstall "Development Tools"
sudo dnf install python3 libX11-devel libxkbfile-devel
```

### Installation and Startup

```bash
# 1. Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/LingShu.git
cd LingShu

# 2. Install dependencies
pnpm install

# 3. Start development mode
pnpm dev
```

> **Tip**: If `node-pty` compilation fails during `pnpm install`, please verify that the build tools mentioned above are correctly installed.

### Common Commands

```bash
pnpm dev              # Development mode (hot reload)
pnpm lint             # Code linting
pnpm lint:fix         # Auto-fix code issues
pnpm typecheck        # TypeScript type checking
pnpm build:mac        # macOS build
pnpm build:win        # Windows build
pnpm build:linux      # Linux build
```

---

## Project Architecture Overview

LingShu uses Electron's standard three-layer architecture:

```
src/
├── main/              # Electron Main Process (Node.js backend)
│   ├── index.ts       # Main process entry point
│   ├── ipc/           # IPC handlers (18 modules)
│   └── services/      # Business services (Git, Terminal, Claude, AI, etc.)
├── renderer/          # React Renderer Process (Frontend UI)
│   ├── components/    # React components (100+)
│   ├── stores/        # Zustand state management (15 stores)
│   ├── hooks/         # Custom hooks (19)
│   └── lib/           # Utility library
├── preload/           # Preload scripts (ContextBridge API)
└── shared/            # Shared type definitions (16 modules)
```

For detailed architecture documentation, see [System Architecture](../architecture/system-architecture).

### Electron Development Considerations

#### Main Process vs Renderer Process

| Dimension | Main Process (`src/main/`) | Renderer Process (`src/renderer/`) |
|-----------|---------------------------|-----------------------------------|
| Environment | Node.js | Browser (Chromium) |
| Capabilities | File system, process management, system APIs | UI rendering, user interaction |
| Communication | `ipcMain.handle()` | `window.api.xxx()` |
| Debugging | Terminal logs | Chrome DevTools |

#### IPC Communication Rules

1. **The renderer process cannot directly access Node.js APIs** (security restriction)
2. All system operations must go through IPC channels:
   - Renderer process calls: `window.api.xxx()`
   - Preload layer bridging: `ipcRenderer.invoke(channel, args)`
   - Main process handling: `ipcMain.handle(channel, handler)`
3. Adding new IPC channels requires synchronized changes in three locations:
   - `src/shared/types/ipc.ts`: Define channel constants
   - `src/main/ipc/xxx.ts`: Implement handlers
   - `src/preload/index.ts`: Expose API

#### Hot Reload Limitations

- **Renderer process**: Vite HMR, changes take effect immediately
- **Main process**: Requires app restart to take effect (`pnpm dev` auto-restarts)
- **Preload scripts**: Requires app restart

---

## Development Workflow

### Branch Management

Create feature branches from the `master` branch:

```bash
git checkout -b feature/your-feature master
git checkout -b fix/your-bugfix master
```

Branch naming conventions:
- `feature/description` — New feature
- `fix/description` — Bug fix
- `docs/description` — Documentation update
- `refactor/description` — Code refactoring

### Development Process

1. Create a feature branch
2. Write code
3. Run checks: `pnpm lint && pnpm typecheck`
4. Commit code (follow commit conventions)
5. Push and create a PR

---

## Code Standards

### Biome

LingShu uses [Biome](https://biomejs.dev/) for code linting and formatting:

```bash
# Check for code issues
pnpm lint

# Auto-fix
pnpm lint:fix

# Type checking
pnpm typecheck
```

**Make sure to run the above commands before committing**. The project is configured with `husky` + `lint-staged`, which automatically runs checks on `git commit`.

### UI Development Standards

LingShu has a complete UI design system. Please follow it strictly:

- **Detailed specifications**: [Design System](../ui/design-system)
- **z-index specifications**: [Z-Index Management](../ui/z-index-management)

**Core Principles**:

1. **Components First**: Prioritize using existing components from `src/renderer/components/ui/`
2. **Use CSS Variables for Colors**: `text-primary`, `bg-accent`, `text-muted-foreground`
3. **Dimension Standards**:
   - Tab bar height: `h-9`
   - Tree node row height: `h-7`
   - Small button: `h-6`
4. **Icons**: Use the Lucide React icon library
5. **Text Truncation**: `min-w-0 flex-1 truncate` + fixed elements `shrink-0`
6. **Animations**: Use Framer Motion, refer to `src/renderer/lib/motion.ts`

### TypeScript Standards

- All code must pass TypeScript strict mode checks
- IPC channels use constants from `src/shared/types/ipc.ts`
- New type definitions go in the corresponding module under `src/shared/types/`

---

## Commit Conventions

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

### Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(editor): add syntax highlighting for Python` |
| `fix` | Bug fix | `fix(terminal): resolve cursor position issue on resize` |
| `docs` | Documentation update | `docs: update installation instructions` |
| `style` | Code style | `style: format with biome` |
| `refactor` | Refactoring | `refactor(git): extract worktree logic to service` |
| `perf` | Performance improvement | `perf(terminal): optimize WebGL rendering` |
| `test` | Tests | `test(git): add worktree service tests` |
| `chore` | Miscellaneous maintenance | `chore: update dependencies` |

### Scopes

Common scopes:
- `editor` — Editor related
- `terminal` — Terminal related
- `git` — Git/Worktree related
- `agent` — Agent related
- `claude` — Claude integration
- `settings` — Settings system
- `ui` — UI components
- `ipc` — IPC communication

---

## Pull Request Process

### Creating a PR

1. Create a feature branch from `master`
2. Complete development and testing
3. Run `pnpm lint && pnpm typecheck` to ensure they pass
4. Push to your fork
5. Create a Pull Request to the `master` branch

### PR Requirements

- [ ] Code passes lint check (`pnpm lint`)
- [ ] Code passes type check (`pnpm typecheck`)
- [ ] PR description clearly explains the changes and purpose
- [ ] Related Issues are linked (if applicable)
- [ ] New features include necessary documentation updates
- [ ] Follows existing code style and architecture patterns

### PR Description Template

```markdown
## Description of Changes

Briefly describe the content and purpose of this PR.

## Change Type

- [ ] New feature (feat)
- [ ] Bug fix (fix)
- [ ] Documentation update (docs)
- [ ] Refactoring (refactor)
- [ ] Other

## Testing Method

Describe how to test these changes.

## Related Issues

Closes #xxx
```

---

## Documentation Contributions

### Documentation Structure

LingShu's documentation lives entirely under `website/`, using Docusaurus i18n for both Chinese and English:

```
LingShu/
├── README.md            # Project front page (English)
├── CONTRIBUTING.md      # Contributing guide (English)
├── CHANGELOG.md         # Changelog (English)
└── website/
    ├── docs/                # Docs source (Chinese, default)
    │   ├── project/             # Project docs
    │   ├── guide/               # User guide
    │   ├── features/            # Feature docs
    │   ├── tutorials/           # Tutorials
    │   ├── architecture/        # Architecture docs
    │   ├── ui/                  # UI design docs
    │   ├── api/                 # API reference
    │   └── dev-plan/            # Development plan
    ├── i18n/en/docusaurus-plugin-content-docs/current/
    │                          # Docs source (English translation, same structure as docs/)
    └── static/img/            # Images, logo, social card
```

### Documentation Writing Standards

1. **Language**: Chinese docs are in `website/docs/`; English translations are in `website/i18n/en/docusaurus-plugin-content-docs/current/`; root-level docs (e.g. `README.md`) are in English
2. **Format**: Markdown format with proper heading hierarchy
3. **Update Time**: Each document should note the last update time at the top or bottom
4. **Cross References**: Use relative paths to reference other documents
5. **Screenshot Placeholders**: Use `<!-- TODO: Add screenshot -->` as placeholder when screenshots are not yet available
6. **Technical Information Consistency**: Ensure version numbers, dependencies, and paths in documents match the actual code

---

## Issue and PR Templates

### Bug Report Template

```markdown
### Problem Description

Briefly describe the issue encountered.

### Steps to Reproduce

1. ...
2. ...
3. ...

### Expected Behavior

Describe the expected correct behavior.

### Actual Behavior

Describe the actual observed behavior.

### Environment Information

- Operating System:
- LingShu Version:
- Node.js Version (if building from source):
```

### Feature Request Template

```markdown
### Feature Description

Describe the feature you would like to add.

### Use Case

Describe why this feature is needed and what problem it solves.

### Suggested Implementation

If you have implementation ideas, please describe them.
```

---

## Questions?

If you have any questions, feel free to:

1. Ask in [GitHub Issues](https://github.com/thornboo/LingShu/issues)
2. Check the [FAQ](faq)

---

*Thank you for your contribution to making LingShu better!*
