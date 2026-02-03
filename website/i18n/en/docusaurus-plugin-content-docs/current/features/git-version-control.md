---
title: "Git Version Control"
sidebar_label: "Git Version Control"
---

# Git Version Control

> Git Operations and Version Control Features | Last Updated: 2026-02-01

---

## Overview

LingShu provides a visual Git version control panel, making Git operations more intuitive.

![Version Control](/img/screenshot-source-control.png)

---

## Version Control Panel

### Changed Files List

View all modified files:

| Status | Marker | Description |
|--------|--------|-------------|
| Modified | **M** | File content has been modified |
| Added | **A** | Newly added file |
| Deleted | **D** | Deleted file |
| Untracked | **U** | File not under version control |

### Staging Operations

- **Stage Single File**: Click the **+** button next to the file
- **Unstage**: Click the **-** button next to a staged file
- **Stage All**: Click the **+** button at the top of the staging area

### Diff Comparison

Click a changed file to view detailed differences:

- **Red**: Deleted content
- **Green**: Added content
- **Line Numbers**: Shows change locations

---

## Commit Operations

### Manual Commit

1. Select files to stage
2. Enter commit message in the input box
3. Click the **Commit** button

### AI-Generated Commit Messages

LingShu supports AI-generated commit messages:

1. Stage the files to commit
2. Click the **AI** icon next to the input box
3. AI will generate a standardized commit message based on the changes
4. Review or modify, then commit

AI-generated commit messages follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

---

## Push and Pull

### Push to Remote

1. Complete local commits
2. Click the **Push** button
3. Code will be pushed to the remote repository

### Pull Updates

1. Click the **Pull** button
2. Pull the latest code from the remote repository
3. Automatically merge into the local branch

---

## Commit History

View the repository's commit history:

- Commit message and author
- Commit time
- List of changed files
- Click a commit to view detailed differences

---

## AI-Generated Branch Names

When creating a new branch, you can use AI to generate standardized branch names:

1. Click **Create Branch**
2. Describe the branch purpose
3. Click the **AI** icon to generate a branch name
4. Branch names follow conventions like `feature/xxx`, `fix/xxx`, etc.

---

## Global Search

High-performance global search powered by ripgrep:

### Search Features

- **Fast Search**: Millisecond-level search speed
- **Regular Expressions**: Supports regex patterns
- **Case Sensitivity**: Toggle case-sensitive mode
- **File Filtering**: Filter results by file type

### Usage

1. Press `Cmd/Ctrl + Shift + F` to open global search
2. Enter search keywords
3. Click search results to jump to the corresponding file location

---

## Related Documentation

- [Worktree Management](./worktree-management)
- [Three-Way Merge](./worktree-management#merging-worktrees)

---

*This document describes LingShu's Git version control features.*
