# Contributing Guide

Thank you for your interest in LingShu! This document provides complete contribution guidelines and development environment instructions.

> 中文版本请参阅 [贡献指南](docs/project/contributing.md)

## Table of Contents

- [Development Environment Setup](#development-environment-setup)
- [Project Architecture Overview](#project-architecture-overview)
- [Development Workflow](#development-workflow)
- [Code Standards](#code-standards)
- [Commit Conventions](#commit-conventions)
- [Pull Request Process](#pull-request-process)
- [Documentation Contribution](#documentation-contribution)
- [Issue and PR Templates](#issue-and-pr-templates)

---

## Development Environment Setup

### Prerequisites

- **Node.js** 20+ (check `package.json` engines field)
- **pnpm** 10.26+
- **Git** 2.20+
- **C/C++ Build Toolchain** (for compiling `node-pty` native dependency)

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

> **Tip**: If `node-pty` compilation fails during `pnpm install`, verify that the above build tools are correctly installed.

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
├── main/              # Electron main process (Node.js backend)
│   ├── index.ts       # Main process entry
│   ├── ipc/           # IPC handlers (18 modules)
│   └── services/      # Business services (Git, Terminal, Claude, AI, etc.)
├── renderer/          # React renderer process (frontend UI)
│   ├── components/    # React components (100+)
│   ├── stores/        # Zustand state management (15 stores)
│   ├── hooks/         # Custom hooks (19)
│   └── lib/           # Utility libraries
├── preload/           # Preload scripts (ContextBridge API)
└── shared/            # Shared type definitions (16 modules)
```

For detailed architecture documentation, see [System Architecture](docs/architecture/system-architecture.md).

### Electron Development Notes

#### Main Process vs Renderer Process

| Aspect | Main Process (`src/main/`) | Renderer Process (`src/renderer/`) |
|--------|---------------------------|-----------------------------------|
| Environment | Node.js | Browser (Chromium) |
| Capabilities | File system, process management, system APIs | UI rendering, user interaction |
| Communication | `ipcMain.handle()` | `window.api.xxx()` |
| Debugging | Terminal logs | Chrome DevTools |

#### IPC Communication Rules

1. **Renderer process cannot directly access Node.js APIs** (security restriction)
2. All system operations must go through IPC channels:
   - Renderer process calls: `window.api.xxx()`
   - Preload layer bridge: `ipcRenderer.invoke(channel, args)`
   - Main process handling: `ipcMain.handle(channel, handler)`
3. Adding new IPC channels requires modifications in three places:
   - `src/shared/types/ipc.ts`: Define channel constants
   - `src/main/ipc/xxx.ts`: Implement handler
   - `src/preload/index.ts`: Expose API

#### Hot Reload Limitations

- **Renderer process**: Vite HMR, changes take effect immediately
- **Main process**: Requires app restart (`pnpm dev` will auto-restart)
- **Preload scripts**: Requires app restart

---

## Development Workflow

### Branch Management

Create feature branches from `master`:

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
5. Push and create PR

---

## Code Standards

### Biome

LingShu uses [Biome](https://biomejs.dev/) for code linting and formatting:

```bash
# Check code issues
pnpm lint

# Auto-fix
pnpm lint:fix

# Type checking
pnpm typecheck
```

**Run these commands before committing**. The project is configured with `husky` + `lint-staged`, which will automatically check on `git commit`.

### UI Development Standards

LingShu has a complete UI design system. Please follow strictly:

- **Detailed standards**: [Design System](docs/ui/design-system.md)
- **z-index standards**: [Z-Index Management](docs/ui/z-index-management.md)

**Core Principles**:

1. **Components first**: Prefer existing components in `src/renderer/components/ui/`
2. **Use CSS variables for colors**: `text-primary`, `bg-accent`, `text-muted-foreground`
3. **Size standards**:
   - Tab bar height: `h-9`
   - Tree node row height: `h-7`
   - Small buttons: `h-6`
4. **Icons**: Use Lucide React icon library
5. **Text truncation**: `min-w-0 flex-1 truncate` + fixed elements `shrink-0`
6. **Animations**: Use Framer Motion, reference `src/renderer/lib/motion.ts`

### TypeScript Standards

- All code must pass TypeScript strict mode checks
- Use channel constants from `src/shared/types/ipc.ts` for IPC
- Add new type definitions to the appropriate module in `src/shared/types/`

---

## Commit Conventions

Follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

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
| `perf` | Performance optimization | `perf(terminal): optimize WebGL rendering` |
| `test` | Testing | `test(git): add worktree service tests` |
| `chore` | Maintenance | `chore: update dependencies` |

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
3. Run `pnpm lint && pnpm typecheck` to ensure passing
4. Push to your fork
5. Create a Pull Request to the `master` branch

### PR Requirements

- [ ] Code passes lint check (`pnpm lint`)
- [ ] Code passes type check (`pnpm typecheck`)
- [ ] PR description clearly explains the changes and purpose
- [ ] Related Issue is linked (if applicable)
- [ ] New features include necessary documentation updates
- [ ] Follows existing code style and architectural patterns

### PR Description Template

```markdown
## Change Description

Briefly describe the content and purpose of this PR.

## Change Type

- [ ] New feature (feat)
- [ ] Bug fix (fix)
- [ ] Documentation update (docs)
- [ ] Refactoring (refactor)
- [ ] Other

## Testing Method

Describe how to test this change.

## Related Issue

Closes #xxx
```

---

## Documentation Contribution

### Documentation Structure

LingShu documentation is organized in two layers:

```
LingShu/
├── README.md            # Project landing page (English)
├── CONTRIBUTING.md      # Contributing guide (English, this file)
├── CHANGELOG.md         # Version changelog (English)
└── docs/                # Documentation (Chinese)
    ├── README.zh-CN.md      # README Chinese version
    ├── project/             # Project meta docs
    ├── guide/               # User guides
    ├── features/            # Feature documentation
    ├── tutorials/           # Tutorials
    ├── architecture/        # Architecture documentation
    ├── ui/                  # UI design specifications
    └── api/                 # API reference
```

### Documentation Writing Standards

1. **Language**: Root directory documents use English, `docs/` uses Simplified Chinese
2. **Format**: Markdown format with proper heading hierarchy
3. **Update time**: Include last update date at the top or bottom of each document
4. **Cross-references**: Use relative paths to reference other documents
5. **Screenshot placeholders**: Use `<!-- TODO: Add screenshot -->` when screenshots are not yet available
6. **Technical information consistency**: Ensure version numbers, dependencies, and paths in documentation match actual code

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

Describe the actual behavior observed.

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
2. Check the [FAQ](docs/project/faq.md)

---

*Thank you for your contribution to making LingShu better!*
