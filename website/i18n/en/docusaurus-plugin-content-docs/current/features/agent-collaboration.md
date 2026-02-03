---
title: "Agent Collaboration"
sidebar_label: "Agent Collaboration"
---

# Agent Collaboration

> Multi-Agent Usage Guide | Last Updated: 2026-02-01

---

## Overview

LingShu supports multiple AI Agents, allowing you to choose the most suitable Agent for each task.

![Agent Panel](/img/screenshot-agents.png)

---

## Supported Agents

| Agent | Chat | Code Editing | Terminal Execution | File Writing |
|-------|:----:|:------------:|:-----------------:|:------------:|
| **Claude Code** | ✅ | ✅ | ✅ | ✅ |
| **Codex CLI** | ✅ | ✅ | ✅ | ✅ |
| **Gemini CLI** | ✅ | - | - | - |
| **Custom CLI** | ✅ | - | - | - |

### Claude Code

Claude Code is LingShu's preferred Agent, with the deepest integration:

- Full chat, editing, terminal, and file writing capabilities
- IDE Bridge for real-time editor state synchronization
- MCP service extension
- Hook injection system

See [Claude Integration](./claude-integration) for details.

### Codex CLI

OpenAI's Codex CLI, with full code generation capabilities:

- Supports code generation and modification
- Can execute terminal commands
- Can write files

See [Codex Integration](./codex-integration) for details.

### Gemini CLI

Google's Gemini CLI, currently primarily supports chat functionality.

See [Gemini Integration](./gemini-integration) for details.

### Custom CLI

LingShu supports registering custom CLI tools as Agents.

---

## Starting an Agent Session

1. Switch to the **Agent Panel** (sidebar 💬 icon)
2. Select the Agent to use in the Agent selector
3. The Agent will start in the current Worktree directory

### Agent-Worktree Binding

Each Worktree has its own independent Agent session:

```
Worktree A ←→ Session A ←→ Agent Instance A
Worktree B ←→ Session B ←→ Agent Instance B
```

This means:
- Switching Worktrees automatically switches to the corresponding Agent session
- Agent contexts in different Worktrees do not interfere with each other
- Different Agents can be used in different Worktrees

---

## Conversing with Agents

The Agent panel is essentially an enhanced terminal that interacts directly with the Agent CLI:

1. Enter your requirements in the input area
2. The Agent understands the context and executes operations
3. Execution results are displayed in real-time in the terminal

### Effective Prompting Tips

- **Be Clear About Goals**: Clearly state what you want
- **Provide Context**: Mention relevant files and background information
- **Break It Down**: Split complex tasks into smaller steps

Example:
```
Create a Button component in the src/components/ directory,
using TypeScript and Tailwind CSS,
supporting both primary and secondary styles.
```

---

## Session Management

### Create New Session

Click the **+** button to create a new Agent session.

### Switch Sessions

Click different sessions in the session bar to switch.

### Session Grouping

Organize related sessions into groups:

1. Right-click a session
2. Select **Move to Group**
3. Select or create a group

### Session Persistence

LingShu supports session persistence:

- Conversation history is saved when the application is closed
- Previous conversations can be restored when reopening the same Worktree
- Implemented via the Agent CLI's `--session-id` / `--resume` parameters

---

## Multi-Agent Parallelism

LingShu's Worktree isolation mechanism supports true multi-Agent parallelism:

```
Repository
├── feature/login      → Claude Code developing login feature
├── feature/dashboard  → Codex CLI developing dashboard
└── hotfix/bug-123     → Claude Code fixing bug
```

Each Agent works in its own independent directory without interference.

---

## Quick Terminal

In the Agent panel, you can execute commands without switching to the terminal panel:

1. Click the **Terminal** button at the bottom of the Agent panel
2. Enter commands in the quick terminal popup
3. Close when done

The quick terminal is ideal for executing simple commands like `npm install`, `git status`, etc.

---

## Status Line

The status line at the bottom of the Agent panel shows the current execution status:

- **Idle**: Agent is waiting for input
- **Running**: Agent is executing a task
- **Error**: An error occurred during execution

---

## Related Documentation

- [Claude Integration](./claude-integration)
- [Worktree Management](./worktree-management)
- [Integrated Terminal](./integrated-terminal)

---

*This document describes LingShu's multi-Agent collaboration features.*
