---
title: "Basic Operations"
sidebar_label: "Basic Operations"
---

# Basic Operations

> Daily Development Workflow Tutorial | Last Updated: 2026-02-01

---

## Overview

This document describes the basic workflow for daily development using LingShu.

---

## Opening a Project

### Adding a Local Repository

1. Launch LingShu
2. Click the **+** button in the left repository sidebar
3. Select a local Git repository directory
4. The repository will appear in the sidebar list

### Cloning a Remote Repository

1. Click the **Clone** button in the repository sidebar
2. Enter the Git repository URL
3. Choose a local storage location
4. Wait for the clone to complete

---

## Browsing Files

### File Tree Operations

- **Expand Directory**: Single-click the directory name
- **Collapse Directory**: Single-click an already expanded directory
- **Open File**: Single-click the file name

### File Tree Context Menu

Right-click a file or directory to:

- Open in external application
- Copy file path
- Rename
- Delete

---

## Editing Code

### Basic Editing

1. Click a file in the file tree to open it
2. Modify code in the editor
3. After modification, the tab will show a dot indicator (indicating unsaved)
4. Use `Cmd/Ctrl + S` to save

### Multi-File Editing

- Click different files to open multiple tabs
- Click tabs to switch files
- Drag tabs to adjust order
- Click the X on a tab to close the file

### Find and Replace

- `Cmd/Ctrl + F`: Find in file
- `Cmd/Ctrl + H`: Find and replace
- `Cmd/Ctrl + Shift + F`: Global search

---

## Using the Terminal

### Opening the Terminal

1. Switch to the **Terminal Panel** (click the terminal icon in the sidebar)
2. The terminal automatically starts in the current Worktree directory

### Basic Operations

- Enter commands and press Enter to execute
- `Cmd/Ctrl + C`: Interrupt current command
- `Cmd/Ctrl + V`: Paste
- `Cmd/Ctrl + K`: Clear screen

### Multiple Terminals

- Click **+** to create a new terminal
- Switch between different terminals in the terminal tab bar

---

## Committing Changes

### Viewing Changes

1. Switch to the **Version Control Panel**
2. View the list of changed files:
   - **M** = Modified
   - **A** = Added
   - **D** = Deleted
   - **U** = Untracked

### Staging Files

1. Click the **+** next to a file to stage a single file
2. Or click the **+** at the top of the staging area to stage all

### Committing

1. Enter a commit message in the commit message input box
2. Or click the **AI** icon to auto-generate a commit message
3. Click the **Commit** button

### Pushing

1. After committing, click the **Push** button
2. Code will be pushed to the remote repository

---

## Conversing with Agents

### Starting an Agent

1. Switch to the **Agent Panel** (💬 icon)
2. Select the Agent to use (e.g., Claude Code)
3. The Agent automatically starts in the current Worktree

### Conversation Interaction

1. Enter your requirements in the input area
2. Press Enter to send
3. Wait for the Agent to respond and execute

### Effective Prompt Examples

```
Create a date formatting utility function under src/utils/
```

```
Please explain the main functionality of the src/main/index.ts file
```

```
Help me fix this error: Cannot read property 'x' of undefined
```

---

## Using Worktrees

### Creating a New Branch

1. Click **+** in the workspace sidebar
2. Enter the new branch name
3. Select which branch to base it on
4. Click Create

### Switching Branches

1. Click the target branch card in the Worktree list
2. Editor, terminal, and Agent state switch automatically

### Advantages

- No need for `git stash`
- Parallel multi-branch development
- Complete state preservation

---

## Daily Workflow Examples

### Developing New Features

```
1. Create new Worktree (feature/xxx)
2. Discuss requirements with AI in the Agent panel
3. Write code
4. Run tests in the terminal
5. Commit and push
6. Merge to main branch
7. Delete Worktree
```

### Fixing Bugs

```
1. Create new Worktree (fix/xxx)
2. Have AI analyze the problem in the Agent panel
3. Modify code
4. Test and verify
5. Commit and push
6. Merge to main branch
```

---

## Related Documentation

- [Advanced Tips](./advanced-tips)
- [Keyboard Shortcuts](./shortcuts)

---

*This document describes LingShu's basic operation workflow.*
