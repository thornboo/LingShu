---
title: "LingShu Product Vision"
sidebar_label: "LingShu Product Vision"
---

# LingShu Product Vision

> Last updated: 2026-02-02

## 1. Product Positioning

**Tagline**: A Minimalist Multi-Agent Collaboration Orchestration Framework — Turn your ideas into reality without worrying about tool configuration or workflow setup.

**Core Value**:
- **Zero Configuration**: Start out-of-the-box without manual installation or complex CLI configuration.
- **Visual Orchestration**: Manage complex development workflows through an intuitive GUI.
- **Multi-Agent Parallelism**: Leverage Git Worktree isolation to allow multiple Agents to work in parallel.
- **Unified Configuration**: One configuration for everything, automatically synced to underlying CLIs.
- **Intelligent Workflow**: Built-in complete R&D loop from requirements analysis, solution design to code implementation.

## 2. Product Architecture Blueprint

### 2.1 Overall Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                            LingShu                                       │
│             Multi-Agent Collaboration Orchestration Platform             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                     🎯 Orchestration Layer                          │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                 │ │
│  │  │ Task Router │  │ Background  │  │   Ralph     │                 │ │
│  │  │ (Category)  │  │   Manager   │  │    Loop     │                 │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘                 │ │
│  │   Intelligent Routing   Background Task Mgmt   Quality Control Loop    │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                     📋 Workflow Layer                               │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌───────────┐  │ │
│  │  │  Evaluate   │→ │   Analyze   │→ │   Design    │→ │  Develop  │  │ │
│  │  │ Requirements│  │ Project Analysis│ Solution Design │ Implementation││ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └───────────┘  │ │
│  │                     Standard R&D Workflow                            │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                     🤖 Agent Layer                                  │ │
│  │                                                                     │ │
│  │  Built-in Role Agents                                               │ │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐      │ │
│  │  │Sisyphus │ │ Oracle  │ │ Explore │ │Librarian│ │ Artistry│      │ │
│  │  │Orchestrator│ │Architect│ │Searcher │ │Researcher│ │Creative │      │ │
│  │  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘      │ │
│  │                                                                     │ │
│  │  Underlying Execution Units                                         │ │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐                   │ │
│  │  │ Claude  │ │  Codex  │ │ Gemini  │ │ Custom  │                   │ │
│  │  │  Code   │ │   CLI   │ │   CLI   │ │ Agents  │                   │ │
│  │  └─────────┘ └─────────┘ └─────────┘ └─────────┘                   │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                     ⚙️ Configuration Layer                          │ │
│  │                                                                     │ │
│  │  Provider Presets         MCP Service Presets     Skill Extension     │ │
│  │  ┌─────────────────┐     ┌─────────────────┐   ┌─────────────────┐ │ │
│  │  │ 302.AI          │     │ context7        │   │ git-master      │ │ │
│  │  │ PackyCode       │     │ exa             │   │ playwright      │ │ │
│  │  │ GLM / Kimi      │     │ playwright      │   │ frontend-ui-ux  │ │ │
│  │  │ AICodeMirror    │     │ websearch       │   │ dev-browser     │ │ │
│  │  └─────────────────┘     └─────────────────┘   └─────────────────┘ │ │
│  └────────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐ │
│  │                     🏗️ Infrastructure Layer                         │ │
│  │  Git Worktree | Terminal (PTY) | Monaco Editor | Claude IDE Bridge │ │
│  └────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Core Capabilities Matrix

LingShu is dedicated to providing a full-stack AI programming experience, integrating the following core capabilities:

| Module | Features | Value |
|--------|----------|-------|
| **Config Engine** | API Preset System, MCP Service Market | Low barrier to entry, zero-config startup |
| **Workflow Engine** | Four-Stage R&D Process, Solution Package Mgmt | Standardized process, improved code quality |
| **Parallel Collab** | Git Worktree Isolation, Background Task Mgmt | True multi-Agent parallel development |
| **Role System** | Preset Expert Agents, Custom Skills | Agents act in more professional roles |
| **Routing System** | Task Intent Recognition, Auto Model Routing | Automatically select the best model for the task |
| **Quality Control** | Ralph Loop, Three-Layer Acceptance | Ensure reliability of AI-generated code |
| **Env Injection** | Hook System, Dynamic Context Injection | Agents aware of project status in real-time |

## 3. Product Forms

**Dual Product Matrix**:

```
LingShu Ecosystem
├── LingShu Desktop (Electron Desktop App)
│   ├── IDE Experience: File Tree + Monaco Editor + Terminal
│   ├── Visual Workflow Orchestration
│   ├── Multi-Agent Collaboration
│   └── Best for: GUI users, visual requirements
│
└── LingShu CLI (Node.js CLI Tool) [Planned]
    ├── Hook System
    ├── Multi-Agent Pipeline
    ├── Workflow Engine
    └── Best for: Server environments, CLI enthusiasts
```

**Design Philosophy**:
1. **Unified Core**: Both share core business logic and configuration formats.
2. **Scenario Complement**: Desktop focuses on interaction experience, CLI focuses on automated integration.

## 4. Core Decisions

### 4.1 Configuration Management Strategy

✅ **Native Configuration Write**

| Tool | Config File | Format |
|------|-------------|--------|
| Claude Code | `~/.claude/settings.json` | JSON |
| Codex CLI | `~/.codex/config.toml` | TOML |
| Gemini CLI | `~/.gemini/settings.json` | JSON |

**Philosophy**: "Config once, use everywhere"
- LingShu acts as a configuration center, automatically syncing changes to native config files.
- Users enjoy configuration convenience even when using CLI outside LingShu.

### 4.2 Agent Configuration Strategy

✅ **Independent Isolation**

Each Agent (Claude/Codex/Gemini) manages its own:
- Provider Configuration
- MCP Servers
- Prompts/Instructions

### 4.3 Preset Update Strategy

✅ **Built-in Integration**

Provider presets and MCP service presets are built into the application and updated with versions, ensuring users always have best-practice configurations.

### 4.4 API Call Methods

✅ **Full Compatibility**

| Method | Description | Scenario |
|--------|-------------|----------|
| Direct Mode | Users enter official API Key | Developers with official accounts |
| Proxy Mode | Support various API proxy services | Users needing flexible billing or network optimization |

### 4.5 Core Interaction Model

✅ **Hybrid Interaction**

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

## 5. Core Feature Roadmap

### 5.1 Phase 0: Basic Capabilities — ✅ Complete

- **IDE Experience**: Monaco Editor + xterm.js + File Tree, providing a comfortable coding environment.
- **Git Worktree Isolation**: Infrastructure for multi-task parallel development.
- **Multi-Agent Support**: Integration of mainstream Agents like Claude, Codex, Gemini.
- **Deep Integration**: Claude IDE Bridge (WebSocket) for real-time sync between editor and Agent.
- **Session Persistence**: Ensure development context is not lost.

### 5.2 Phase 1: Zero Configuration Experience

**Provider Preset System**:
- [ ] Built-in mainstream Provider presets (302.AI, PackyCode, GLM, Kimi, etc.).
- [ ] Quick preset selection, one-click auto-fill for complex configurations.
- [ ] Intelligent writing to underlying tool config files.

**MCP Service Ecosystem**:
- [ ] Built-in curated MCP services (File ops, Search, Testing, etc.).
- [ ] One-click enable/disable services, no manual dependency installation.
- [ ] Independent MCP config management for different Agents.

**Configuration Management**:
- [ ] Multi-environment config switching.
- [ ] One-click backup and restore.

### 5.3 Phase 2: Role & Skill System

**Agent Role Presets**:
- [ ] Built-in expert roles (Oracle Architect, Librarian Researcher, etc.).
- [ ] Support for user-defined Agent roles.
- [ ] Role capability definition (System Prompt, Tool Whitelist, Model Preference).

**Skill System**:
- [ ] Introduce Skill concept for modular Agent capability extension.
- [ ] Built-in common Skills (Git management, Frontend dev, Test writing).
- [ ] Open Skill definition standard in Markdown format.

**Intelligent Routing**:
- [ ] Task intent recognition and classification.
- [ ] Automatic model routing based on task type.
- [ ] Dynamic Prompt injection mechanism.

### 5.4 Phase 3: Workflow Engine

**Standardized Workflow**:
- [ ] Implement four-stage standard process: Evaluate → Analyze → Design → Develop.
- [ ] Introduce requirement scoring mechanism to ensure input quality.
- [ ] Intelligent task complexity determination and diversion.

**Solution Package Mechanism**:
- [ ] Structured solution package management (proposal.md + tasks.md).
- [ ] Complete change tracking and archiving system.

**Quality Gate System**:
- [ ] Ralph Loop quality control cycle, auto-correcting errors.
- [ ] Three-layer acceptance system (Phase, Gate, Flow acceptance).
- [ ] EHRB security detection mechanism.

### 5.5 Phase 4: Parallel Collaboration & Visual Orchestration

**Parallel Session Management**:
- [ ] Background task manager for unified Agent resource scheduling.
- [ ] Multi-Agent concurrency control and state synchronization.
- [ ] Real-time visualization of task execution progress.

**Visual Orchestrator**:
- [ ] Drag-and-drop workflow designer.
- [ ] Rich workflow template marketplace.
- [ ] Real-time graphical display of execution process.

## 6. Technical Stack

### 6.1 Desktop Application (LingShu Desktop)

| Layer | Technology | Reason |
|-------|------------|--------|
| Framework | Electron | Cross-platform consistency, rich Node.js ecosystem |
| Frontend | React 19 + TypeScript | Component-based, Type safety, active community |
| Style | Tailwind CSS | High dev efficiency, consistent styling |
| State | Zustand | Lightweight, simple API |
| Editor | Monaco Editor | Industry standard, powerful features |
| Terminal | xterm.js + node-pty | Excellent performance, good compatibility |
| Build | Vite + electron-vite | Extremely fast build experience |

### 6.2 CLI Tool (LingShu CLI)

| Layer | Technology | Reason |
|-------|------------|--------|
| Language | TypeScript (Node.js) | Share core codebase with Desktop |
| CLI Framework | Commander.js | Standard library for CLI interaction |
| Interaction | Inquirer.js | Excellent user input experience |
| Style | Chalk | Terminal output beautification |
| Build | unbuild / tsup | Zero-config packaging, ESM support |

## 7. Differentiation

Compared to general AI workflow tools, LingShu has unique advantages in vertical domains:

| Aspect | General Tools | LingShu |
|--------|---------------|---------|
| **Focus** | General AI tasks | **AI Coding Collaboration** |
| **Interaction** | Single chat or canvas | **Chat + Code Editor + Visual Orchestration** |
| **Barrier** | Complex concepts | **Zero barrier, out-of-the-box** |
| **Language** | English first | **Chinese optimized** |
| **Deployment** | Web/Self-hosted | **Desktop Native, Local First** |

## 8. Business Model

**Free Open Source** + Optional Value-Added Services

| Tier | Content | Price |
|------|---------|-------|
| Free | Core features, BYO API Key | Free |
| Proxy Service | Unified API interface, config-free | Pay-as-you-go |
| Premium Templates | Professional workflow templates | Optional paid |

---

*This document records the product vision and core decisions of LingShu, updated continuously as the project evolves.*

## Related Documents

- [Getting Started](../guide/getting-started) — Installation and initial setup
- [Feature Guides](../features/code-editor) — Detailed feature descriptions
- [System Architecture](../architecture/system-architecture) — Technical architecture details
- [Implementation Status](./implementation-status) — Feature implementation progress
