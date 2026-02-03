<p align="center">
  <img src="website/static/img/logo.png" alt="LingShu Logo" width="120" />
</p>

<h1 align="center">LingShu (灵枢)</h1>

<p align="center">
  <strong>A Minimalist Multi-Agent Collaboration Orchestration Framework</strong>
</p>

<p align="center">
  Turn your ideas into reality without worrying about tool configuration or workflow setup.
</p>

<p align="center">
  English | <a href="https://thornboo.github.io/LingShu/docs/">简体中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Electron-39-47848F?logo=electron&logoColor=white" alt="Electron" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white" alt="pnpm" />
  <img src="https://img.shields.io/badge/Biome-lint-60A5FA?logo=biome&logoColor=white" alt="Biome" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License" />
</p>

---

<!-- TODO: Add GIF demo -->

## Key Features

<table>
<tr>
<td width="50%">

### 🤖 Multi-Agent Collaboration

Use Claude Code, Codex CLI, Gemini CLI, and other AI Agents simultaneously. Each Agent works in parallel within its own isolated Worktree.

</td>
<td width="50%">

### 🌿 Git Worktree Isolation

Each branch has its own physical directory, editor state, terminal session, and Agent context. Say goodbye to `git stash` — true parallel development.

</td>
</tr>
<tr>
<td width="50%">

### 📝 Professional IDE Experience

Monaco Editor (same as VS Code) + xterm.js terminal + file tree + version control. A professional development environment out of the box.

</td>
<td width="50%">

### 🔗 Deep Claude Integration

IDE Bridge for real-time editor state sync, MCP service management, Hook injection, Prompt management — deeply integrated with Claude Code.

</td>
</tr>
<tr>
<td width="50%">

### 🎨 AI-Enhanced Features

AI-generated commit messages, AI-generated branch names, streaming code review. Let AI enhance every step of your development workflow.

</td>
<td width="50%">

### 🌐 Chinese-First

Native Chinese experience, designed for Chinese developers, lowering the barrier to AI-assisted programming collaboration.

</td>
</tr>
</table>

---

## Screenshots

<details>
<summary><b>Agent Chat Panel</b> - Real-time conversation with AI Agents</summary>

![Agent Panel](website/static/img/feature-agents.png)

</details>

<details>
<summary><b>Code Editor</b> - Professional editing with Monaco Editor</summary>

![Code Editor](website/static/img/feature-editor.png)

</details>

<details>
<summary><b>Git Version Control</b> - Visual Git operations</summary>

![Git Version Control](website/static/img/feature-git.png)

</details>

<details>
<summary><b>Integrated Terminal</b> - WebGL high-performance terminal</summary>

![Integrated Terminal](website/static/img/feature-terminal.png)

</details>

<details>
<summary><b>Three-Way Merge</b> - Visual conflict resolution</summary>

![Three-Way Merge](website/static/img/feature-merge.png)

</details>

---

## Architecture Overview

```
┌──────────────────────────────────────────────────────────────┐
│                       Electron Shell                          │
│                                                              │
│  ┌───────────────────┐   IPC    ┌─────────────────────────┐  │
│  │  Renderer Process  │ ◀═════▶ │     Main Process         │  │
│  │                    │         │                          │  │
│  │  React 19          │         │  18 IPC Modules          │  │
│  │  100+ Components   │         │  Git / Terminal / Claude  │  │
│  │  15 Zustand Stores │         │  AI / Files / Search     │  │
│  │  19 Custom Hooks   │         │  Agent / Hapi / Updater  │  │
│  └───────────────────┘         └─────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │              Shared Types (16 modules)                │    │
│  └──────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

---

## Comparison with Similar Products

| Aspect | Cursor | Windsurf | VS Code + Copilot | **LingShu** |
|--------|--------|----------|-------------------|-------------|
| Positioning | AI Code Editor | AI IDE | Plugin Enhancement | **Multi-Agent Collaboration Framework** |
| Agent Support | Built-in | Built-in | Plugin | **Claude + Codex + Gemini + Custom** |
| Multi-Agent Parallel | ❌ | ❌ | ❌ | **✅ Worktree Isolation** |
| Git Worktree | ❌ | ❌ | Plugin | **✅ First-Class Citizen** |
| Session Persistence | Partial | Partial | ❌ | **✅ Full Persistence** |
| Visual Orchestration | ❌ | ❌ | ❌ | **✅ (Planned)** |
| Open Source | ❌ | ❌ | Partial | **✅ MIT License** |
| Chinese-First | ❌ | ❌ | ❌ | **✅** |
| Zero Configuration | Partial | Partial | ❌ | **✅ (Planned)** |

---

## Project Vision

**LingShu: The Next-Generation Multi-Agent Orchestration Platform**

LingShu aims to bridge the gap between human ideas and software reality. By orchestrating multiple AI Agents in parallel, it transforms the development process from a serial, manual workflow into a parallel, intelligent collaboration.

### Core Philosophy

1.  **Parallelism First**: Why wait for one task to finish? LingShu treats Git Worktrees as parallel execution units, allowing multiple Agents to work on different features simultaneously.
2.  **Zero Configuration**: Developer time should be spent on coding, not configuring tools. LingShu provides built-in presets for major AI providers and MCP services.
3.  **Quality Built-in**: From automated code reviews to strict workflow stages, quality control is woven into the fabric of the development process.
4.  **Workflow Orchestration**: Beyond simple chat, LingShu orchestrates complex development workflows—from requirements analysis to implementation and verification.

### Product Matrix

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

---

## Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Electron | 39.2.7 |
| Frontend | React + TypeScript | 19.1.4 / 5.9.3 |
| Styling | Tailwind CSS | 4.1.18 |
| State Management | Zustand | 5.0.9 |
| Editor | Monaco Editor | 0.55.1 |
| Terminal | xterm.js + node-pty | 6.1.0 / 1.1.0 |
| Syntax Highlighting | Shiki | 3.20.0 |
| Animation | Framer Motion | 12.23.26 |
| Git | simple-git | 3.30.0 |
| Search | @vscode/ripgrep | 1.17.0 |
| Build | electron-vite | 5.0.0 |

---

## Quick Start

### Build from Source

```bash
# Prerequisites: Node.js 20+, pnpm 10.26+, Git 2.20+

# Clone the repository
git clone https://github.com/thornboo/LingShu.git
cd LingShu

# Install dependencies
pnpm install

# Development mode
pnpm dev
```

### Build Application

```bash
pnpm build:mac    # macOS (DMG)
pnpm build:win    # Windows (NSIS)
pnpm build:linux  # Linux (AppImage)
```

### Code Quality

```bash
pnpm lint         # Lint code
pnpm lint:fix     # Auto-fix issues
pnpm typecheck    # Type checking
```

> **Detailed installation guide**: See [Getting Started](https://thornboo.github.io/LingShu/en/docs/guide/getting-started)

---

## Roadmap

- [x] **Phase 0**: Core Capabilities — ✅ Complete
  - IDE experience, Git Worktree, Multi-Agent support, Deep Claude integration
- [ ] **Phase 1**: Zero Configuration Experience
  - API preset system, Proxy service support, Multi-language UI
- [ ] **Phase 2**: Workflow Engine
  - Four-stage workflow, Package mechanism, Acceptance system
- [ ] **Phase 3**: Quality Control
  - Multi-Agent pipeline, Ralph Loop quality gates, Standard injection
- [ ] **Phase 4**: Visual Orchestration
  - Drag-and-drop workflow, Template marketplace, Real-time progress visualization

> **Detailed progress**: See [Implementation Status](https://thornboo.github.io/LingShu/en/docs/project/implementation-status)

---

## Documentation

### User Documentation

- [Getting Started](https://thornboo.github.io/LingShu/en/docs/guide/getting-started) — Installation and initial setup
- [Interface Overview](https://thornboo.github.io/LingShu/en/docs/guide/interface-overview) — Main interface areas
- [Initial Configuration](https://thornboo.github.io/LingShu/en/docs/guide/initial-configuration) — API Key and Agent configuration
- [FAQ](https://thornboo.github.io/LingShu/en/docs/project/faq) — Frequently asked questions
- [Product Vision](https://thornboo.github.io/LingShu/en/docs/project/product-vision) — Product roadmap
> Browse the full docs site: https://thornboo.github.io/LingShu/

### Feature Guides

- [Code Editor](https://thornboo.github.io/LingShu/en/docs/features/code-editor) — Monaco Editor features
- [Integrated Terminal](https://thornboo.github.io/LingShu/en/docs/features/integrated-terminal) — xterm.js terminal features
- [Git Version Control](https://thornboo.github.io/LingShu/en/docs/features/git-version-control) — Git operations guide
- [Worktree Management](https://thornboo.github.io/LingShu/en/docs/features/worktree-management) — Git Worktree isolation
- [Agent Collaboration](https://thornboo.github.io/LingShu/en/docs/features/agent-collaboration) — Multi-Agent collaboration
- [Hapi Remote Sharing](https://thornboo.github.io/LingShu/en/docs/features/hapi-remote-sharing) — Remote Agent sharing via Web/Telegram
- [Claude Integration](https://thornboo.github.io/LingShu/en/docs/features/claude-integration) — Deep Claude integration
- [Codex Integration](https://thornboo.github.io/LingShu/en/docs/features/codex-integration) — Codex CLI guide
- [Gemini Integration](https://thornboo.github.io/LingShu/en/docs/features/gemini-integration) — Gemini CLI guide
- [Code Review](https://thornboo.github.io/LingShu/en/docs/features/code-review) — AI code review
- [Settings System](https://thornboo.github.io/LingShu/en/docs/features/settings-system) — Settings pages guide

### Tutorials

- [Basic Operations](https://thornboo.github.io/LingShu/en/docs/tutorials/basic-operations) — Daily development workflow
- [Advanced Tips](https://thornboo.github.io/LingShu/en/docs/tutorials/advanced-tips) — Advanced usage tips
- [Keyboard Shortcuts](https://thornboo.github.io/LingShu/en/docs/tutorials/shortcuts) — Keyboard shortcuts reference

### Developer Documentation

- [System Architecture](https://thornboo.github.io/LingShu/en/docs/architecture/system-architecture) — Overall technical architecture
- [Main Process Architecture](https://thornboo.github.io/LingShu/en/docs/architecture/main-process-architecture) — Main Process details
- [Renderer Process Architecture](https://thornboo.github.io/LingShu/en/docs/architecture/renderer-process-architecture) — Renderer Process details
- [IPC Communication Design](https://thornboo.github.io/LingShu/en/docs/architecture/ipc-communication-design) — IPC channel design
- [Implementation Status](https://thornboo.github.io/LingShu/en/docs/project/implementation-status) — Feature implementation progress
- [Design System](https://thornboo.github.io/LingShu/en/docs/ui/design-system) — UI design specifications
- [Component Guidelines](https://thornboo.github.io/LingShu/en/docs/ui/component-guidelines) — Component usage guidelines
- [Z-Index Management](https://thornboo.github.io/LingShu/en/docs/ui/z-index-management) — z-index specifications
- [IPC Channel List](https://thornboo.github.io/LingShu/en/docs/api/ipc-channels) — Complete IPC channel reference
- [Type Definitions](https://thornboo.github.io/LingShu/en/docs/api/type-definitions) — Shared types documentation
- [State Management](https://thornboo.github.io/LingShu/en/docs/api/state-management) — Zustand Store API
- [Development Guidelines](https://thornboo.github.io/LingShu/en/docs/project/development-guidelines) — Code and documentation standards
- [Contributing Guide](CONTRIBUTING.md) — How to contribute
- [Changelog](CHANGELOG.md) — Version history

---

## Contributing

We welcome all forms of contribution! See [CONTRIBUTING.md](CONTRIBUTING.md) for:

- Development environment setup
- Code standards and commit conventions
- Pull Request process
- Electron development notes

---

## Acknowledgments

See [NOTICE.md](NOTICE.md) for open source acknowledgments and third-party resource credits.

---

## License

[MIT License](LICENSE) - Copyright (c) 2026 LingShu Contributors
