# PROJECT KNOWLEDGE BASE

**Generated:** 2026-01-13
**Commit:** ccc93c2
**Branch:** main

## OVERVIEW

LingShu - Git Worktree Manager + Multi AI Agent Integration. Electron 39 + React 19 + TypeScript 5.9 + Tailwind 4.

## STRUCTURE

```
LingShu/
├── src/
│   ├── main/          # Electron Main Process (IPC, Services, Menu)
│   ├── preload/       # Electron Preload Scripts (Context Bridge)
│   ├── renderer/      # React Frontend (Components, Stores, Hooks)
│   └── shared/        # Cross-process Shared Type Definitions
├── resources/         # Static Resources (438 Ghostty themes)
├── scripts/           # Build Scripts (dev.js process management)
├── website/           # Documentation Site (Docusaurus)
└── build/             # Electron Builder Icon Resources
```

## WHERE TO LOOK

| Task | Location | Notes |
|------|----------|-------|
| IPC Communication | `src/main/ipc/*.ts` | 17 handler modules, separated by function |
| State Management | `src/renderer/stores/*.ts` | Zustand stores, settings.ts is largest (37KB) |
| UI Components | `src/renderer/components/ui/` | @coss/ui components, 52 files |
| Git Operations | `src/main/services/git/` | simple-git wrapper |
| Terminal | `src/main/services/terminal/` + `src/renderer/hooks/useXterm.ts` | node-pty + xterm.js |
| AI Agent | `src/main/services/claude/` | Claude IDE Bridge (7 files) |
| Type Definitions | `src/shared/types/*.ts` | 15 type files, ipc.ts is the most important |
| Design System | `website/docs/ui/design-system.md` | **Required reading for UI development** |

## CONVENTIONS

### Toolchain (Non-standard Configuration)
- **Biome** replaces ESLint/Prettier — configured in `biome.json`
- **Tailwind 4** new syntax — `@theme` block defined in `globals.css`
- **OKLCH Color Space** — not traditional HEX/HSL

### Path Aliases
```typescript
@/*      → src/renderer/*
@shared/* → src/shared/*
```

### Commit Conventions (defined in CLAUDE.md)
- Conventional Commits format
- `feat|fix|ci|build` types go into Release Notes

## ANTI-PATTERNS (Forbidden)

| Forbidden | Reason |
|-----------|--------|
| `as any` / `@ts-ignore` | Biome rules explicitly forbid type escapes |
| Manually implementing UI components | Must prioritize `@coss/ui`, see `website/docs/ui/design-system.md` |
| CDN loading Monaco worker | CSP restrictions, must use local worker import |
| Directly modifying `globals.css` theme | Use Ghostty themes sync mechanism |

## UNIQUE STYLES

### UI Dimension Constants
```
Tab bar:    h-9 (36px)
Tree node:  h-7 (28px)
Small btn:  h-6 (24px)
Indent:     depth * 12 + 8px
```

### Flexbox Truncation Pattern
```tsx
// Fixed element
<Icon className="h-4 w-4 shrink-0" />
// Truncatable text
<span className="min-w-0 flex-1 truncate">{text}</span>
```

### Icon Color Mapping
- Directory: `text-yellow-500`
- TypeScript: `text-blue-500`
- JavaScript: `text-yellow-400`

## COMMANDS

```bash
# Development
pnpm dev              # electron-vite dev (custom scripts/dev.js wrapper)

# Build
pnpm build            # electron-vite build
pnpm build:mac        # Build macOS (sign + notarize)
pnpm build:win        # Build Windows
pnpm build:linux      # Build Linux

# Quality Checks
pnpm typecheck        # tsc --noEmit
pnpm lint             # biome check
pnpm lint:fix         # biome check --write
```

## NOTES

- **No automated tests** — Project relies on TypeScript + Biome for quality assurance
- **Native modules** — `node-pty`, `@parcel/watcher` require `postinstall` compilation
- **Settings Store is large** — `settings.ts` 37KB, read structure carefully before modifying
- **Claude IDE Bridge** — `src/main/services/claude/ClaudeIdeBridge.ts` is the MCP integration core
- **Process cleanup** — `scripts/dev.js` handles SIGINT/SIGTERM to ensure proper PTY exit
