---
title: "Development Guidelines"
sidebar_label: "Development Guidelines"
---

# Development Guidelines

> Code and documentation standards | Last updated: 2026-02-02

---

## Code Standards

### Comment Language

**All code comments must be written in English** to ensure internationalization compatibility and broad collaboration.

```typescript
// Good
// Initialize the terminal instance with default configuration
const terminal = new Terminal(options);

// Bad
// Initialize terminal instance with default config (non-English comments)
const terminal = new Terminal(options);
```

### Comment Requirements

Comments are **required** in the following scenarios:

1. **Complex business logic** — Explain why, not what
2. **Non-obvious code** — Magic numbers, special handling, workarounds
3. **Public APIs** — Purpose and parameter descriptions for functions, classes, and interfaces
4. **TODO/FIXME** — Pending items and known issues

```typescript
// Good - Explain the reason
// Use RAF buffering to prevent UI freezing during rapid terminal output
const flushBuffer = () => {
  requestAnimationFrame(() => {
    terminal.write(buffer);
    buffer = '';
  });
};

// Good - Public API documentation
/**
 * Create a new worktree for parallel development
 * @param branch - Branch name for the new worktree
 * @param startPoint - Optional starting commit/branch
 * @returns The created worktree information
 */
export async function createWorktree(branch: string, startPoint?: string): Promise<Worktree>

// Good - Mark known issues
// FIXME: This is a temporary workaround for electron#12345, remove after upgrade
```

---

## Documentation Standards

### Language Distribution

The project uses a **bilingual documentation structure** for internationalization:

- **Root directory documents** (README.md, CONTRIBUTING.md, CHANGELOG.md, CLAUDE.md, AGENTS.md) use **English**
- **Documents under website/i18n/en/docusaurus-plugin-content-docs/current/** use **English**
- **Documents under website/docs/** use **Chinese**

### File Naming

**Documentation file names use English (kebab-case)**, directory names use English.

```
website/docs/
├── guide/              # Directory names in English
│   ├── getting-started.md      # File names in English
│   └── interface-overview.md
├── features/
│   ├── code-editor.md
│   └── integrated-terminal.md
└── project/
    └── faq.md
```

### Document Structure

Each document should contain:

1. **Title** — Level 1 heading, consistent with the file name
2. **Meta information** — Brief description and update date
3. **Body** — Content organized with appropriate heading levels

```markdown
# Document Title

> Brief description | Last updated: YYYY-MM-DD

---

## First-Level Section

### Second-Level Section

Body content...
```

---

## Commit Conventions

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[scope]: <description>

[optional body]
```

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation update |
| `style` | Code style (no logic changes) |
| `refactor` | Refactoring |
| `perf` | Performance improvement |
| `test` | Test related |
| `chore` | Miscellaneous maintenance |

---

## Code Style

The project uses **Biome** for code linting and formatting:

```bash
pnpm lint         # Check code
pnpm lint:fix     # Auto-fix
```

---

## Related Documents

- [Contributing Guide](contributing)
- [Design System](../ui/design-system)
- [Component Guidelines](../ui/component-guidelines)

---

*This document defines the development standards for the LingShu project.*
