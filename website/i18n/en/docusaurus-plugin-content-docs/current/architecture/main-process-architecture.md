---
title: "Main Process Architecture"
sidebar_label: "Main Process Architecture"
---

# Main Process Architecture

> Main Process Detailed Architecture | Last Updated: 2026-02-01

---

## Overview

The Main Process is the backend core of LingShu, running in the Node.js environment, responsible for system-level operations, process management, and file I/O.

---

## Startup Flow

```
app.whenReady()
  └── init()
      ├── checkGitEnvironment()       // Git environment check
      ├── registerIpcHandlers()       // Register all IPC handlers
      ├── initI18n()                  // Initialize internationalization
      └── createMainWindow()          // Create main window
```

### Lifecycle Management

- `will-quit`: Asynchronous `cleanupAllResources()` for graceful cleanup
- `SIGINT/SIGTERM`: Synchronous `cleanupAllResourcesSync()` for immediate termination

---

## Service Layer Architecture

The main process business logic is centralized in `src/main/services/`, organized by functional domain:

```
src/main/services/
├── git/                    # Git Version Control
│   ├── GitService.ts       # Core Git Operations
│   ├── WorktreeService.ts  # Worktree Lifecycle Management
│   ├── checkGit.ts         # Git Environment Check
│   └── encoding.ts         # File Encoding Detection
│
├── claude/                 # Claude Deep Integration
│   ├── ClaudeIdeBridge.ts  # WebSocket IDE Bridge
│   ├── ClaudeHookManager.ts # Hook Injection System
│   ├── ClaudeProviderManager.ts # API Provider Configuration
│   ├── McpManager.ts       # MCP Server Management
│   ├── PluginsManager.ts   # Plugin Management
│   ├── PromptsManager.ts   # Prompt Management
│   └── mcpTools.ts         # MCP Tool Definitions
│
├── terminal/               # Terminal Management
│   ├── PtyManager.ts       # PTY Lifecycle Management
│   └── ShellDetector.ts    # Shell Environment Detection
│
├── ai/                     # AI Enhanced Capabilities
│   ├── providers.ts        # AI Provider Management
│   ├── commit-message.ts   # AI-Generated Commit Messages
│   ├── branch-name.ts      # AI-Generated Branch Names
│   └── code-review.ts      # Streaming Code Review
│
├── files/                  # File System
│   ├── FileWatcher.ts      # Multi-Directory Monitoring
│   └── LocalFileAccess.ts  # Local File Read/Write
│
├── agent/                  # Agent Management
│   └── AgentRegistry.ts    # Agent Type Registry
│
├── search/                 # Search Service
│   └── SearchService.ts    # ripgrep Full-Text Search
│
├── cli/                    # CLI Tools
│   ├── CliDetector.ts      # CLI Tool Detection
│   └── CliInstaller.ts     # CLI Tool Installation
│
├── hapi/                   # Remote Sharing
│   ├── HapiServerManager.ts    # Hapi Server
│   └── CloudflaredManager.ts   # Cloudflare Tunnel
│
├── updater/                # Auto Update
│   └── AutoUpdater.ts
│
├── proxy/                  # Proxy Configuration
│   └── ProxyConfig.ts
│
├── app/                    # Application Services
│   ├── AppDetector.ts      # System Application Detection
│   └── constants.ts        # Constants Definition
│
├── i18n.ts                 # Internationalization Service
└── MenuBuilder.ts          # Menu Builder
```

---

## Core Service Details

### Git Service

**GitService** wraps `simple-git`, providing secure Git operation APIs:

- `authorizedWorkdirs` whitelist security mechanism
- Supports status / commit / push / pull / diff / log / stash and other operations
- AI Enhancement: Generate commit messages, streaming code review

**WorktreeService** manages the complete Git Worktree lifecycle:

- Create / Remove / List / Activate
- Merge conflict detection and handling
- Workspace physical isolation guarantee

### Claude Deep Integration

**ClaudeIdeBridge** establishes IDE bridging via WebSocket:

- Real-time sync of editor selection and cursor position
- Workspace directory awareness (`workspaceFolders`)
- Supports Claude Code's IDE protocol

**ClaudeHookManager** manages Hook injection:

- Read/write `~/.claude/hooks/` configuration
- Supports custom Hook rules

**McpManager** manages MCP server configuration:

- Read/write `~/.claude.json`
- Supports adding/removing/configuring MCP servers

### Terminal Service

**PtyManager** unified management of virtual terminal instances:

```
Data Flow: Renderer ↔ IPC ↔ node-pty ↔ Shell/Agent CLI
```

- Multi-terminal instance parallel management
- Graceful shutdown: Wait for PTY process to fully terminate

### AI Service

**commit-message.ts** - AI-Generated Commit Messages:

- Analyze Git diff
- Generate messages conforming to Conventional Commits specification

**code-review.ts** - Streaming Code Review:

- Based on Git diff analysis
- Real-time streaming output of review results

### File Service

**FileWatcher** Multi-Directory Monitoring:

- Uses chokidar to monitor file changes
- Follows .gitignore rules
- Automatically triggers file tree refresh

**LocalFileAccess** Local File Read/Write:

- File encoding detection (jschardet)
- Encoding conversion (iconv-lite)

---

## Entry File

Main process entry: `src/main/index.ts`

Main responsibilities:
1. Initialize Electron application
2. Register all IPC handlers
3. Create and manage main window
4. Handle application lifecycle events

---

## Related Documentation

- [System Architecture](./system-architecture)
- [IPC Communication Design](./ipc-communication-design)

---

*This document describes the detailed architecture of the LingShu main process.*
