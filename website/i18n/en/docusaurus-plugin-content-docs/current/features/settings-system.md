---
title: "Settings System"
sidebar_label: "Settings System"
---

# Settings System

> Settings Pages Guide | Last Updated: 2026-02-01

---

## Overview

LingShu provides rich configuration options, managed through 8 settings pages.

![Settings Page](/img/screenshot-agents-setting.png)

---

## Opening Settings

- **Menu**: LingShu → Settings
- **Shortcut**: `Cmd/Ctrl + ,`

---

## Settings Pages

### General Settings

Basic application settings:

| Setting | Description |
|---------|-------------|
| Interface Language | Select application display language |
| Startup Behavior | Whether to restore last session on startup |
| Auto Update | Whether to automatically check and install updates |

### Appearance Settings

Interface appearance configuration:

| Setting | Description |
|---------|-------------|
| Theme Mode | Light / Dark / Follow System |
| Color Scheme | Select color theme |
| Font Family | UI font selection |
| Font Size | Interface font size |

### AI Settings

AI provider configuration, supporting different models for different features (commit messages, code review, branch naming):

| Setting | Description |
|---------|-------------|
| **Commit Message Generation** | Select Provider and model for generating Commit Messages |
| **Code Review** | Select Provider, model, and language for Code Review |
| **Branch Name Generation** | Select Provider, model, and Prompt for generating branch names |
| **Reasoning Level** | (Codex only) Set reasoning depth (None ~ xHigh) |
| **Timeout Settings** | Set AI request timeout |

### Editor Settings

Monaco editor configuration:

| Setting | Description |
|---------|-------------|
| Indent Style | Spaces / Tabs |
| Indent Size | 2 / 4 / 8 |
| Font Size | Editor font size |
| Font Family | Code font selection |
| Auto Save | Enable / Disable auto-save |
| Line Numbers | Show / Hide line numbers |
| Minimap | Show / Hide code minimap |
| Bracket Matching | Bracket match highlighting |

### Agent Settings

Agent behavior configuration:

| Setting | Description |
|---------|-------------|
| Default Agent | Default Agent to use |
| Session Persistence | Whether to save session history |
| Auto Restore | Whether to automatically restore last session |

### Shortcut Settings

Customize key bindings:

- View all shortcuts
- Custom key bindings
- Conflict detection
- Reset to defaults

See [Keyboard Shortcuts](../tutorials/shortcuts) for details.

### Integration Settings

External tool integration:

| Setting | Description |
|---------|-------------|
| Terminal Application | External terminal selection |
| Code Editor | External editor selection |
| File Manager | External file manager |
| Diff Tool | External diff tool |

### Hapi Settings

Remote sharing configuration:

| Setting | Description |
|---------|-------------|
| **Enable Hapi** | Start Hapi service, default port 3006 |
| **Public Access** | Expose service via Cloudflare Tunnel (Quick/Auth mode) |
| **Access Token** | Set API access token (cliApiToken) |
| **Telegram Integration** | Configure Bot Token and allowed Chat IDs |
| **Web Configuration** | Set public URL |
| **Happy Integration** | Enable Happy Agent runtime support |

---

## Settings Window Modes

LingShu's settings window supports two modes:

### Dialog Mode

Standard settings dialog, displayed fullscreen when opened.

### Floating Window Mode

Draggable floating window for adjusting configuration while working:

1. Click the **Float** button in the top-right corner of the settings window
2. The window becomes a draggable floating window
3. You can edit code while adjusting settings

---

## Claude-Specific Settings

Claude Code has additional specialized settings:

### Claude Provider

- API Provider management
- Multi-Provider switching
- Configuration file: `~/.claude/settings.json`

### MCP Settings

- MCP server management
- Add/remove servers
- Configuration file: `~/.claude.json`

### Prompt Settings

- CLAUDE.md editing
- Project instruction management

### Hook Settings

- Hook rule management
- Custom hooks

### Plugin Settings

- Plugin browser
- Install/uninstall plugins

---

## Configuration File Locations

| Configuration | File Location |
|---------------|---------------|
| App Settings | `~/.lingshu/settings.json` |
| Claude Settings | `~/.claude/settings.json` |
| MCP Configuration | `~/.claude.json` |
| Hook Configuration | `~/.claude/hooks/` |

---

## Related Documentation

- [Initial Configuration](../guide/initial-configuration)
- [Claude Integration](./claude-integration)
- [Keyboard Shortcuts](../tutorials/shortcuts)

---

*This document describes LingShu's settings system.*
