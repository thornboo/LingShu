---
title: "System Architecture"
sidebar_label: "System Architecture"
---

# System Architecture

> LingShu System Architecture Overview | Last Updated: 2026-02-01

---

## Architecture Overview

LingShu is an Electron-based multi-Agent collaboration orchestration desktop application. Its core philosophy is **"Git Worktree Isolation + Multi-Agent Parallelism"**. Through Git Worktree technology, each feature branch has its own independent physical directory, editor state, terminal session, and AI Agent context.

### Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Electron | 39.2.7 |
| Frontend | React + TypeScript | 19.1.4 / 5.9.3 |
| Styling | Tailwind CSS | 4.1.18 |
| State Management | Zustand | 5.0.9 |
| Editor | Monaco Editor | 0.55.1 |
| Terminal | xterm.js + node-pty | 6.1.0 / 1.1.0 |
| Git | simple-git | 3.30.0 |
| Search | @vscode/ripgrep | 1.17.0 |
| Animation | Framer Motion | 12.23.26 |
| Build | electron-vite | 5.0.0 |

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                          Electron Shell                             │
│                                                                     │
│  ┌─────────────────────────┐    IPC     ┌────────────────────────┐  │
│  │     Renderer Process    │ ◀════════▶ │     Main Process       │  │
│  │                         │  (Preload) │                        │  │
│  │  ┌───────────────────┐  │            │  ┌──────────────────┐  │  │
│  │  │   React App       │  │            │  │   IPC Handlers   │  │  │
│  │  │                   │  │            │  │   (18 modules)   │  │  │
│  │  │  ┌─────────────┐  │  │            │  └────────┬─────────┘  │  │
│  │  │  │ Components  │  │  │            │           │            │  │
│  │  │  │ (100+)      │  │  │            │  ┌────────▼─────────┐  │  │
│  │  │  ├─────────────┤  │  │            │  │    Services      │  │  │
│  │  │  │ Stores (15) │  │  │            │  │                  │  │  │
│  │  │  ├─────────────┤  │  │            │  │  Git / Terminal  │  │  │
│  │  │  │ Hooks (19)  │  │  │            │  │  Claude / AI     │  │  │
│  │  │  └─────────────┘  │  │            │  │  Files / Search  │  │  │
│  │  └───────────────────┘  │            │  │  Agent / Hapi    │  │  │
│  └─────────────────────────┘            │  └──────────────────┘  │  │
│                                         └────────────────────────┘  │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                   Shared Types (16 modules)                   │   │
│  └──────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘

External Connections:
  ├── Git CLI ←→ simple-git
  ├── PTY ←→ node-pty (Shell/Agent CLI)
  ├── WebSocket ←→ Claude IDE Bridge
  ├── File System ←→ FileWatcher / LocalFileAccess
  └── Cloudflare Tunnel ←→ Hapi Remote Sharing
```

---

## Three-Layer Architecture

LingShu follows Electron's standard three-layer architecture:

```
┌───────────────────┐
│  Renderer Process  │  React UI + State Management + User Interaction
│  (src/renderer/)   │
├───────────────────┤
│   Preload Layer    │  ContextBridge API (~760 lines, secure bridging)
│  (src/preload/)    │
├───────────────────┤
│   Main Process     │  Node.js Backend + System API + Process Management
│  (src/main/)       │
└───────────────────┘
```

| Layer | Responsibility | Technology |
|-------|----------------|------------|
| Renderer Process | UI Rendering, State Management, User Interaction | React 19, Zustand, Monaco, xterm.js |
| Preload Layer | API Exposure, Secure Bridging | contextBridge, ipcRenderer |
| Main Process | System API, Process Management, File Operations | Node.js, simple-git, node-pty |

---

## Code Statistics

| Area | File Count | Lines of Code |
|------|------------|---------------|
| Main Process (`src/main`) | 35+ | ~8,000 |
| Renderer Process (`src/renderer`) | 100+ | ~10,000 |
| Preload Layer (`src/preload`) | 2 | ~800 |
| Shared Types (`src/shared`) | 16 | ~2,000 |
| **Total** | **153+** | **~21,000** |

---

## Design Decisions

### 1. Git Worktree Isolation

**Strategy**: Physical Isolation + Context Isolation

Each Worktree has its own independent:
- Physical file directory
- Editor tabs and cursor state
- Terminal session
- Agent conversation context

**Advantage**: Eliminates branch switching costs, supports true parallel development.

### 2. Panel State Preservation

**Strategy**: No destruction on switch, hidden using CSS `invisible`

**Reason**: Terminal and editor initialization costs are high; destroying and rebuilding causes noticeable lag and state loss.

### 3. Session Persistence

**Strategy**: Agent conversations support cross-session recovery

**Implementation**: Restore historical conversation context through Agent CLI's `--session-id` and `--resume` parameters.

### 4. IDE Deep Integration

**Strategy**: WebSocket real-time bidirectional communication

**Implementation**: ClaudeIdeBridge establishes WebSocket connection with Claude Code, synchronizing editor selection, cursor position, and workspace information in real-time, giving the Agent complete IDE awareness capabilities.

### 5. Modular Architecture

**Strategy**: Strict separation of responsibilities between Main Process / Renderer Process / Preload Script

- Main Process: System-level operations, process management, file I/O
- Renderer Process: UI rendering, state management, user interaction
- Preload Layer: Secure bridging, exposing minimal necessary APIs

---

## Related Documentation

- [Main Process Architecture](./main-process-architecture)
- [Renderer Process Architecture](./renderer-process-architecture)
- [IPC Communication Design](./ipc-communication-design)

---

*This document provides a technical architecture overview of the LingShu project.*
