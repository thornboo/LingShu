# CLAUDE.md - LingShu (灵枢) Project Guide

> Project configuration file for Claude Code, containing project context, product vision, technical decisions, and development guidelines.

---

## 1. Project Overview

### 1.1 Name
**LingShu (灵枢)** - A Minimalist Multi-Agent Collaboration Orchestration Framework

### 1.2 Tagline
Turn your ideas into reality without worrying about tool configuration or workflow setup.

### 1.3 About LingShu
LingShu is an open-source project licensed under the MIT License. See [NOTICE.md](./NOTICE.md) for details.

### 1.4 Core Philosophy
**LingShu = IDE Core + Zero Config + Intelligent Workflow + Quality Control**

| Module | Features |
|--------|----------|
| **IDE Core** | Professional editor + Git Worktree isolation + Multi-model parallelism |
| **Zero Config** | API preset system, out-of-the-box experience |
| **Intelligent Workflow** | Four-stage workflow + Solution package mechanism + Acceptance gates |
| **Quality Control** | Mandatory standard injection + Multi-Agent pipeline + Ralph Loop |

---

## 2. Product Positioning

### 2.1 Target Users
1. **Non-programmers**: Have ideas but can't code; use conversational interaction.
2. **Programmers**: Can code but dislike configuration; use conversation + workflow orchestration.

### 2.2 Core Value
- No manual installation of CLI tools (Claude Code, Codex, Gemini CLI).
- Visual operations—just click and go.
- Users focus on ideas; LingShu handles the rest.

### 2.3 Product Matrix

```
LingShu Ecosystem
├── LingShu Desktop (Electron Desktop App) ← Current Project
│   ├── IDE Experience: File Tree + Monaco Editor + Terminal
│   ├── Visual Workflow Orchestration
│   ├── Multi-Agent Collaboration
│   └── Best for: GUI users, visual requirements
│
└── LingShu CLI (Node.js CLI Tool) [Planned]
    ├── Hook System
    ├── Multi-Agent Pipeline
    └── Best for: Server environments, CLI enthusiasts
```

### 2.4 Differentiation

| Aspect | General AI Tools | LingShu |
|--------|------------------|---------|
| Focus | General tasks | **AI Coding Collaboration** |
| Interaction | Single mode | **Conversation + Visual Hybrid** |
| Barrier | Complex concepts | **Zero barrier** |
| Language | English first | **Chinese optimized** |
| Deployment | Web/Self-hosted | **Desktop Native** |

---

## 3. Core Features Roadmap

### 3.1 IDE Core Capabilities (Phase 0)
- [x] Git Worktree Management (Create, Switch, Delete)
- [x] Multi-Agent Support (Claude, Codex, Gemini)
- [x] Monaco Code Editor
- [x] xterm.js Terminal
- [x] File Tree Explorer
- [x] Three-Way Merge Tool
- [x] AI Code Review
- [x] Session Persistence

### 3.2 Planned Features

**Phase 1: Zero Configuration Experience**
- [ ] API Preset System (302.AI, GLM, MiniMax, etc.)
- [ ] Intelligent Configuration Merging
- [ ] Proxy Service Support
- [ ] Multi-language UI (Chinese First)

**Phase 2: Workflow Engine**
- [ ] Four-Stage Workflow: Evaluate → Analyze → Design → Develop
- [ ] Solution Package Mechanism (Timestamped + Archiving)
- [ ] Three-Layer Acceptance System
- [ ] Execution Report Mechanism

**Phase 3: Quality Control**
- [ ] Multi-Agent Pipeline: Dispatch/Plan/Implement/Check
- [ ] Ralph Loop Quality Gate
- [ ] Mandatory Standard Injection
- [ ] Layered Context Management

**Phase 4: Visual Orchestration**
- [ ] Drag-and-Drop Workflow Orchestration
- [ ] Workflow Template Marketplace
- [ ] Real-time Progress Visualization

---

## 4. Technical Stack

### 4.1 Desktop Application (LingShu Desktop)

| Layer | Technology | Version | Reason |
|-------|------------|---------|--------|
| Framework | Electron | 39+ | Cross-platform consistency, Node.js ecosystem |
| Frontend | React | 19 | Rich ecosystem, Type safety |
| Language | TypeScript | 5.9 | Type safety |
| Styling | Tailwind CSS | 4 | Rapid development, consistency |
| State | Zustand | 5 | Lightweight, simple |
| Editor | Monaco Editor | 0.55 | Industry standard |
| Terminal | xterm.js + node-pty | 6.1 / 1.1 | Industry standard |
| Git | simple-git | 3.30 | Developer friendly API |
| Build | electron-vite | 5.0 | Vite ecosystem |

### 4.2 CLI Tool (LingShu CLI) [Planned]

| Layer | Technology | Reason |
|-------|------------|--------|
| Language | TypeScript | Share code with Desktop |
| CLI Framework | Commander.js | Lightweight, mature |
| Interaction | Inquirer.js | Interactive prompts |
| Build | unbuild / tsup | Zero config, ESM support |

### 4.3 Technical Decisions

**Q: Why Electron over Tauri?**

| Aspect | Electron | Tauri |
|--------|----------|-------|
| Compatibility | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Extensibility | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Bundle Size | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Memory Usage | ⭐⭐ | ⭐⭐⭐⭐⭐ |

**Decision**: Choose Electron
- Proven architecture for complex IDEs
- Rich Node.js ecosystem for MCP/Terminal integration
- 100% Cross-platform consistency
- Shared TypeScript codebase with CLI tool

---

## 5. API Integration

LingShu supports multiple API integration methods:

### 5.1 Direct API Key
- Claude API (Anthropic)
- OpenAI API
- Google Gemini API
- Other compatible APIs

### 5.2 Proxy Service (Planned)
- Unified LingShu API interface
- No need to apply for individual keys
- Pay-as-you-go

### 5.3 API Preset System
Pre-configured providers for instant setup:
- 302.AI
- GLM
- MiniMax
- Kimi
- PackyCode

---

## 6. Interaction Model

### 6.1 Hybrid Interaction
LingShu uses a **Chat + Visual** hybrid model:

```
┌─────────────────────────────────────────────────────────────┐
│                        LingShu Interface                     │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────┐  ┌─────────────────────────────┐  │
│  │                     │  │                             │  │
│  │   Chat Interaction   │  │   Visual Orchestration      │  │
│  │                     │  │                             │  │
│  │  "Create a Todo      │  │  [Analyze] → [Design] →     │  │
│  │   App for me"       │  │  [Code] → [Test] → [Deploy] │  │
│  │                     │  │                             │  │
│  └─────────────────────┘  └─────────────────────────────┘  │
│                                                             │
│  Users can:                                                  │
│  - Chat for simple tasks                                     │
│  - Drag & drop for complex workflows                         │
│  - Combine both                                              │
└─────────────────────────────────────────────────────────────┘
```

### 6.2 Workflow Granularity
User selectable:
- **Coarse**: Requirements → Design → Code → Test (4-5 nodes)
- **Fine**: Every file, every function as a node
- Defaults to Coarse; advanced users can refine

---

## 7. Development Guidelines

### 7.1 UI Guidelines
See `docs/ui/design-system.md` for details:

- **Components First**: Reuse existing components; do not implement duplicates.
- **Colors**: Use CSS variables (`text-primary`, `bg-accent`, `text-muted-foreground`).
- **Dimensions**: Tab bar `h-9`, Tree node `h-7`, Small button `h-6`.
- **Spacing**: Compact `gap-1`, Standard `gap-2`, Indent `depth * 12 + 8px`.
- **Icons**: Lucide React (Yellow for folders, Blue for TS, Yellow for JS).
- **Truncation**: `min-w-0 flex-1 truncate` + `shrink-0` for fixed elements.
- **Monaco**: Local worker, theme sync with terminal.

### 7.2 Commit Guidelines
Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>
```

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `style` | Code style |
| `refactor` | Refactoring |
| `perf` | Performance |
| `test` | Tests |
| `chore` | Maintenance |

### 7.3 Code Comments
- **Language**: All code comments must be in **English**.
- See [Development Guidelines](./docs/project/development-guidelines.md).

### 7.4 Code Style
- Use Biome for linting and formatting.
- Run `pnpm lint` to check.
- Run `pnpm lint:fix` to auto-fix.

---

## 8. Project Structure

```
LingShu/
├── src/                          # Source Code
│   ├── main/                     # Electron Main Process
│   │   ├── index.ts              # Entry Point
│   │   ├── services/             # Backend Services
│   │   │   ├── git/              # Git Operations
│   │   │   ├── terminal/         # Terminal Management
│   │   │   ├── claude/           # Claude Integration
│   │   │   └── ...
│   │   └── ipc/                  # IPC Handlers
│   ├── renderer/                 # React Renderer Process
│   │   ├── components/           # UI Components
│   │   ├── hooks/                # Custom Hooks
│   │   ├── stores/               # Zustand Stores
│   │   └── ...
│   └── preload/                  # Preload Scripts
├── docs/                        # Documentation (Chinese)
│   ├── project/                  # Project Meta Docs
│   ├── guide/                    # User Guide
│   ├── features/                 # Feature Specs
│   ├── tutorials/                # Tutorials
│   ├── architecture/             # Architecture Docs
│   ├── ui/                       # UI Design System
│   ├── api/                      # API Reference
│   └── dev-plan/                 # Development Plans
├── build/                        # Build Resources
├── resources/                    # App Resources
├── scripts/                      # Build Scripts
├── LICENSE                       # MIT License
├── NOTICE.md                     # Open Source Notice
├── CLAUDE.md                     # This File
├── package.json                  # Project Config
└── electron-builder.yml          # Build Config
```

---

## 9. Quick Commands

```bash
# Install dependencies
pnpm install

# Dev mode
pnpm dev

# Lint
pnpm lint
pnpm lint:fix

# Typecheck
pnpm typecheck

# Build
pnpm build:mac    # macOS
pnpm build:win    # Windows
pnpm build:linux  # Linux
```

---

## 10. Related Documents

- [Product Vision](./docs/project/product-vision.md)
- [Design System](./docs/ui/design-system.md)
- [Open Source Notice](./NOTICE.md)

---

*This document serves as the project guide for Claude Code to understand the project context and standards.*