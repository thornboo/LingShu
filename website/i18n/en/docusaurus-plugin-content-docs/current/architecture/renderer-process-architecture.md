---
title: "Renderer Process Architecture"
sidebar_label: "Renderer Process Architecture"
---

# Renderer Process Architecture

> Renderer Process Detailed Architecture | Last Updated: 2026-02-01

---

## Overview

The Renderer Process is the frontend core of LingShu, running in the Chromium browser environment, responsible for UI rendering, state management, and user interaction.

---

## Layout System

```
App.tsx
├── tree mode          # Repository + Workspace merged sidebar
└── columns mode       # Repository and Workspace independent sidebars

MainContent.tsx (Core Dispatcher)
├── AgentPanel         # AI Agent conversation panel
├── FilePanel          # Monaco code editing panel
├── TerminalPanel      # Integrated terminal panel
└── SourceControlPanel # Version control panel
```

### State Preservation Strategy

Panels remain mounted during switching (CSS `invisible`), preserving terminal sessions and editor state, avoiding re-initialization.

---

## Component Architecture

```
src/renderer/components/
├── ui/                 # Base UI Component Library (40+)
│   │                   # Based on @base-ui/react (coss ui)
│   ├── dialog.tsx      # Modal Dialog
│   ├── menu.tsx        # Dropdown Menu
│   ├── popover.tsx     # Floating Card
│   ├── tabs.tsx        # Tab Pages
│   ├── combobox.tsx    # Searchable Select
│   ├── accordion.tsx   # Collapsible Panel
│   ├── code-block.tsx  # Code Block
│   └── ...             # More Components
│
├── chat/               # Agent Chat Panel (7)
│   ├── AgentPanel.tsx  # Agent Panel Container
│   ├── AgentTerminal.tsx # Agent Output Terminal
│   ├── AgentGroup.tsx  # Agent Group Display
│   ├── SessionBar.tsx  # Session Bar
│   └── StatusLine.tsx  # Status Line
│
├── files/              # File Editing Panel
│   ├── FilePanel.tsx   # File Panel Container
│   └── EditorArea.tsx  # Monaco Editor Wrapper
│
├── terminal/           # Terminal Panel
│   ├── TerminalPanel.tsx
│   └── ShellTerminal.tsx
│
├── worktree/           # Worktree Management
│   ├── WorktreeList.tsx
│   ├── WorktreeCard.tsx
│   ├── CreateWorktreeDialog.tsx
│   ├── MergeWorktreeDialog.tsx
│   └── MergeEditor.tsx # Three-Way Merge Editor
│
├── layout/             # Layout Components
│   ├── MainContent.tsx # Core Content Dispatcher
│   ├── TreeSidebar.tsx # Tree Sidebar
│   ├── RepositorySidebar.tsx
│   ├── WindowTitleBar.tsx
│   └── ActionPanel.tsx
│
├── settings/           # Settings Page (17)
│   ├── SettingsDialog.tsx
│   ├── GeneralSettings.tsx
│   ├── AppearanceSettings.tsx
│   ├── AISettings.tsx
│   ├── EditorSettings.tsx
│   ├── AgentSettings.tsx
│   ├── claude-provider/ # Claude Configuration Provider
│   ├── mcp/            # MCP Configuration
│   ├── prompts/        # Prompt Editing
│   └── plugins/        # Plugin Management
│
├── git/                # Git Panel
├── source-control/     # Version Control Panel
├── search/             # Search Functionality
├── group/              # Repository Group Management
└── repository/         # Repository Settings
```

---

## State Management (Zustand)

15 Zustand Stores, isolated by functional domain:

| Store | Responsibility | Key State |
|-------|----------------|-----------|
| `settings` | Global Settings | Theme, Shortcuts, AI Config, Editor Config |
| `agentSessions` | Agent Sessions | Session List, Message History, Active Session |
| `agentStatus` | Agent Status | Running State, Progress Info |
| `editor` | Editor State | Tab List, Cursor Position, Editor Config |
| `terminal` | Terminal Sessions | Terminal Instance List, Active Terminal |
| `worktree` | Worktree Info | Current Worktree, List |
| `worktreeActivity` | Worktree Activity | File Change Monitoring |
| `repository` | Repository Info | Current Repository Path, Branch Info |
| `navigation` | Navigation State | Current Panel, Sidebar State |
| `sourceControl` | Version Control | Changed Files List, Staging Area |
| `codeReviewContinue` | Code Review | Review Context, Progress |
| `cloneTasks` | Clone Tasks | Clone Progress, Task Status |
| `terminalWrite` | Terminal Write | Data Write Queue |
| `unsavedPrompt` | Unsaved Prompt | Unsaved File Warning |
| `initScript` | Init Script | Initialization State |

### Core Design Patterns

- **Domain Isolation**: Each functional module has an independent Store, avoiding state coupling
- **Worktree Isolation**: `WorktreeEditorState` saves/restores editor state per workspace
- **Context Switching**: `switchWorktree()` automatically saves current state + loads target state

---

## Custom Hooks

19 core Hooks encapsulating complex business logic:

| Hook | Responsibility |
|------|----------------|
| `useXterm` | xterm.js integration (WebGL rendering, link detection, shortcuts) |
| `useFileTree` | File tree expand/select/search logic |
| `useWorktree` | Worktree lifecycle operations |
| `useGit` | Git operations wrapper |
| `useSourceControl` | Version control panel operations |
| `useEditor` | Editor operations wrapper |
| `useTerminal` | Terminal operations wrapper |
| `useCodeReview` | AI code review workflow |
| `useResizable` | Panel resize logic |
| `useDraggable` | Drag functionality |
| `useDebouncedSave` | Debounced auto-save |
| `useFileWatcher` | File change listener |
| `useGitHistory` | Commit history query |
| `useWindowFocus` | Window focus events |
| `useKeybindingInterceptor` | Shortcut key interception |
| `useTerminalScrollToBottom` | Terminal auto-scroll |
| `useOutputState` | Output panel state |
| `useAppDetector` | System application detection |
| `use-mobile` | Mobile device detection |

---

## Monaco Editor Integration

### Features

- **Worker Configuration**: Local Worker files, adapted for Electron environment (avoiding CSP issues)
- **Syntax Enhancement**: Shiki support for Vue/Svelte/Astro and other language highlighting
- **Theme Sync**: Generate Monaco theme from terminal Ghostty theme
- **Inline Comments**: Custom `IContentWidget` for inline annotations

### Worker Configuration Example

```typescript
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'typescript' || label === 'javascript') return new tsWorker();
    return new editorWorker();
  },
};
```

---

## xterm.js Terminal

### Features

- **Rendering Engine**: WebGL priority, DOM fallback
- **Performance Optimization**: `requestAnimationFrame` buffer merging
- **Link Detection**: Recognizes `file.ts:10:5` format, supports click-to-jump
- **Shortcuts**: macOS-style shortcut optimization

---

## Related Documentation

- [System Architecture](./system-architecture)
- [IPC Communication Design](./ipc-communication-design)

---

*This document describes the detailed architecture of the LingShu renderer process.*
