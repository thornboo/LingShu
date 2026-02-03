---
title: "Code Editor"
sidebar_label: "Code Editor"
---

# Code Editor

> Monaco Editor Feature Guide | Last Updated: 2026-02-01

---

## Overview

LingShu integrates Monaco Editor (same as VS Code), providing a professional code editing experience.

![Code Editor](/img/screenshot-editor.png)

---

## Core Features

### Syntax Highlighting

- **100+ Language Support**: Monaco natively supports most programming languages
- **Shiki Enhancement**: Enhanced highlighting for Vue, Svelte, Astro, and other languages
- **Auto Detection**: Automatically selects language based on file extension

### Smart Editing

- **Code Completion**: Intelligent code completion suggestions
- **Parameter Hints**: Function parameter and type hints
- **Code Folding**: Fold/unfold code blocks by region
- **Multi-cursor Editing**: `Alt + Click` to add multiple cursors
- **Bracket Matching**: Automatically highlights matching brackets

### Find and Replace

- **Find in File**: `Cmd/Ctrl + F`
- **Find and Replace**: `Cmd/Ctrl + H`
- **Regular Expressions**: Supports regex search
- **Case Sensitivity**: Toggle case-sensitive mode

---

## Tab Management

### Basic Operations

- **Open File**: Click a file in the file tree
- **Switch File**: Click a tab
- **Close File**: Click the close button on the tab
- **Drag to Reorder**: Drag tabs to adjust order

### Status Indicators

- **Unsaved Marker**: A dot indicator appears on the tab when modifications are unsaved
- **Active Indicator**: A highlight bar appears at the top of the currently active tab

### Tab Constraints

- Minimum width: 120px
- Maximum width: 180px
- Long file names are automatically truncated

---

## Auto Save

LingShu provides a debounced auto-save mechanism:

- Automatically triggers save after you stop typing
- Default delay time can be adjusted in settings
- Auto-save does not trigger formatting

Manual save: `Cmd/Ctrl + S`

---

## Theme Sync

Editor theme automatically syncs with terminal theme:

- Generates Monaco theme from Ghostty terminal theme
- Maintains overall IDE visual consistency
- Supports light/dark/follow system modes

---

## Encoding Detection

LingShu uses `jschardet` to automatically detect file encoding:

- Supports UTF-8, GBK, GB2312, and other common encodings
- Automatically converts to correct encoding for display
- Preserves original encoding when saving after edits

---

## Keyboard Shortcuts

| Shortcut | Function |
|----------|----------|
| `Cmd/Ctrl + S` | Save current file |
| `Cmd/Ctrl + P` | Quick open file |
| `Cmd/Ctrl + F` | Find in file |
| `Cmd/Ctrl + H` | Find and replace |
| `Cmd/Ctrl + Shift + F` | Global search |
| `Cmd/Ctrl + W` | Close current tab |
| `Cmd/Ctrl + Tab` | Switch tabs |
| `Cmd/Ctrl + Z` | Undo |
| `Cmd/Ctrl + Shift + Z` | Redo |
| `Cmd/Ctrl + D` | Select next match |
| `Alt + Up/Down` | Move line |
| `Alt + Shift + Up/Down` | Copy line |
| `Alt + Click` | Add multi-cursor |

---

## Settings Options

Configurable in **Settings → Editor Settings**:

- **Indent Style**: Spaces or Tabs
- **Indent Size**: 2, 4, etc.
- **Font Size**: Editor font size
- **Font Family**: Code font selection
- **Auto Save**: Enable/disable auto-save
- **Line Numbers**: Show/hide line numbers
- **Minimap**: Show/hide code minimap

---

## Related Documentation

- [Git Version Control](./git-version-control)
- [Keyboard Shortcuts](../tutorials/shortcuts)

---

*This document describes LingShu's Monaco code editor features.*
