---
title: "Interface Overview"
sidebar_label: "Interface Overview"
---

# Interface Overview

> LingShu Main Interface Guide | Last Updated: 2026-02-01

---

## Interface Layout

LingShu uses a classic IDE three-column layout:

![Main Interface](/img/screenshot-main.png)

```
┌──────────────────────────────────────────────────────────────┐
│                        Title Bar                              │
├────────┬─────────────────────────────────────────────────────┤
│        │                                                     │
│  Repo  │              Main Content Area                      │
│ Sidebar│                                                     │
│        │  ┌─────────────────────────────────────────────┐    │
│  ┌──┐  │  │                                             │    │
│  │Re│  │  │   Agent Panel / Editor / Terminal / VCS     │    │
│  │po│  │  │                                             │    │
│  │Li│  │  │                                             │    │
│  │st│  │  └─────────────────────────────────────────────┘    │
│  └──┘  │                                                     │
│        │                                                     │
│  ┌──┐  │                                                     │
│  │Wo│  │                                                     │
│  │rk│  │                                                     │
│  │sp│  │                                                     │
│  └──┘  │                                                     │
│        │                                                     │
├────────┴─────────────────────────────────────────────────────┤
│                        Status Bar                             │
└──────────────────────────────────────────────────────────────┘
```

---

## Main Areas

### Repository Sidebar

Manage your Git repositories:

- **Repository List**: Displays all added repositories
- **Group Management**: Organize related repositories into groups, with Emoji icon support
- **Add Repository**: Click the **+** button to add a local repository or clone a remote one
- **Repository Actions**: Right-click menu provides repository settings, open externally, and other options

### Workspace Sidebar

Manage the current repository's workspace:

- **Worktree List**: Displays all Git Worktrees
- **File Tree**: Browse and operate workspace files
- **Create Worktree**: Click **+** to create a new working branch

### Main Content Area

The main content area switches between different panels via the left action panel:

| Panel | Icon | Function |
|-------|------|----------|
| **Agent Panel** | 💬 | Interactive conversation with AI Agents |
| **File Panel** | 📄 | Monaco code editor with multi-tab support |
| **Terminal Panel** | 💻 | Integrated terminal with multiple instances |
| **Version Control Panel** | 🔀 | View Git changes and commit |

### Status Bar

Displays current status information:

- Current branch
- Agent execution status
- File encoding
- Cursor position

---

## Action Panel

The action panel is located on the left side of the main content area, used to switch between different function panels:

![Action Panel](/img/screenshot-action-panel.png)

From top to bottom:

1. **Agent Panel** — Converse with AI Agents
2. **File Panel** — Code editing
3. **Terminal Panel** — Command line operations
4. **Version Control Panel** — Git operations

---

## Panel Introduction

### Agent Panel

![Agent Panel](/img/screenshot-agents.png)

The Agent panel is LingShu's core interaction area:

- **Agent Selection**: Switch between Claude Code / Codex / Gemini and other Agents
- **Session Management**: Create, switch, and restore Agent sessions
- **Session Grouping**: Organize related sessions into groups
- **Quick Terminal**: Execute commands without switching panels
- **Status Line**: Display current Agent execution status

### File Panel

![Code Editor](/img/screenshot-editor.png)

Code editing panel based on Monaco Editor (same as VS Code):

- **Multi-tab**: Open multiple files simultaneously
- **Syntax Highlighting**: Support for 100+ programming languages
- **Smart Hints**: Code completion and parameter hints
- **Theme Sync**: Editor theme synchronized with terminal colors

### Terminal Panel

![Integrated Terminal](/img/screenshot-terminal.png)

High-performance integrated terminal based on xterm.js:

- **Multiple Terminal Instances**: Run multiple terminals simultaneously
- **WebGL Rendering**: GPU acceleration for excellent performance
- **Link Detection**: Recognize file paths, click to navigate

### Version Control Panel

![Version Control](/img/screenshot-source-control.png)

Visual Git operations panel:

- **Changed Files List**: View modified, added, and deleted files
- **Staging Operations**: Selectively stage files
- **Diff Comparison**: View file modification details
- **Commit Operations**: Write commit messages and commit
- **AI Assistance**: Auto-generate commit messages and branch names

---

## Settings Window

Open settings via **Menu → Settings** or shortcut `Cmd/Ctrl + ,`:

![Settings Page](/img/screenshot-agents-setting.png)

The settings window supports two modes:

- **Dialog Mode**: Standard settings dialog
- **Floating Window Mode**: Draggable floating window for adjusting configuration while working

---

## Next Steps

- Configure Agent and API → [Initial Configuration](./initial-configuration)
- Explore all features → [Feature Guides](../features/code-editor)

---

*This document describes LingShu's main interface layout and area functions.*
