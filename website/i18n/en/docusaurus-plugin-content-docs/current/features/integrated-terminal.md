---
title: "Integrated Terminal"
sidebar_label: "Integrated Terminal"
---

# Integrated Terminal

> xterm.js Terminal Feature Guide | Last Updated: 2026-02-01

---

## Overview

LingShu provides a high-performance integrated terminal based on xterm.js, allowing you to execute commands without switching windows.

![Integrated Terminal](/img/screenshot-terminal.png)

---

## Core Features

### High-Performance Rendering

- **WebGL Rendering**: Prioritizes GPU-accelerated rendering
- **DOM Fallback**: Automatically falls back to DOM rendering when WebGL is unavailable
- **Performance Optimization**: `requestAnimationFrame` buffer merging

### Multi-Terminal Management

- **Multiple Instances**: Run multiple terminals simultaneously
- **Independent Sessions**: Each terminal instance runs independently
- **Tab Switching**: Click to switch between terminal tabs

### Shell Detection

LingShu automatically detects the system shell:

| Platform | Supported Shells |
|----------|------------------|
| macOS | zsh, bash, fish |
| Linux | bash, zsh, fish, sh |
| Windows | PowerShell, cmd |

---

## Link Detection

The terminal supports smart link detection:

- **File Paths**: Recognizes `file.ts:10:5` format
- **Click to Navigate**: Click a link to open the corresponding location in the editor
- **URL Detection**: Recognizes HTTP/HTTPS links

Example:
```
Error at src/main/index.ts:42:10
       ↑ Click to jump to index.ts line 42, column 10
```

---

## Quick Terminal

The Agent panel provides a quick terminal feature:

1. Click the terminal button at the bottom of the Agent panel
2. Enter commands in the quick terminal popup
3. Close when done

The quick terminal doesn't require switching panels, ideal for quickly executing simple commands.

---

## Theme Sync

Terminal colors automatically sync with the editor theme:

- Uses Ghostty terminal themes
- Supports light/dark modes
- Maintains overall IDE visual consistency

---

## Keyboard Shortcuts

| Shortcut | Function |
|----------|----------|
| `` Cmd/Ctrl + ` `` | Toggle terminal panel |
| `Cmd/Ctrl + Shift + T` | New terminal |
| `Cmd/Ctrl + C` | Copy / Interrupt command |
| `Cmd/Ctrl + V` | Paste |
| `Cmd/Ctrl + K` | Clear screen |

### macOS-Style Shortcuts

Terminal shortcuts are optimized for macOS:

- `Cmd + C`: Copy (when text is selected) / Interrupt (when no text is selected)
- `Cmd + V`: Paste
- `Cmd + A`: Select all
- `Cmd + K`: Clear screen

---

## Worktree Binding

Each Worktree has its own independent terminal session:

- Terminal automatically starts in the Worktree directory
- Terminal state is preserved when switching Worktrees
- Terminals in different Worktrees do not interfere with each other

---

## Performance Tips

### Avoid Large Output

The terminal is not designed for displaying large amounts of data:

```bash
# Not recommended
cat large-file.txt

# Recommended
head -n 100 large-file.txt
less large-file.txt
```

### GPU Drivers

Ensure your system GPU drivers are up to date for optimal WebGL rendering performance.

---

## Related Documentation

- [Agent Collaboration](./agent-collaboration)
- [Keyboard Shortcuts](../tutorials/shortcuts)

---

*This document describes LingShu's integrated terminal features.*
