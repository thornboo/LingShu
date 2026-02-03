---
title: "Worktree Management"
sidebar_label: "Worktree Management"
---

# Worktree Management

> Git Worktree Feature Guide | Last Updated: 2026-02-01

---

## What is Git Worktree

Git Worktree is a built-in Git feature that allows a single repository to have multiple working directories simultaneously, each corresponding to a branch.

### Traditional Approach vs Worktree Approach

**Traditional Approach**:
```
Single directory ← Requires git checkout to switch branches
               ← Must stash or commit before switching
               ← State is lost, files need to be reopened
```

**Worktree Approach**:
```
repository/
├── main/           ← Main branch directory
├── feature/login/  ← Feature branch with independent directory
└── hotfix/bug-123/ ← Hotfix branch with independent directory
```

---

## Worktree in LingShu

In LingShu, Worktree is a first-class citizen. Each Worktree has completely independent:

| Resource | Isolation Method |
|----------|-----------------|
| File System | Physical directory isolation |
| Editor State | Tabs and cursor positions saved independently |
| Terminal Session | Independent terminal instances |
| Agent Context | Independent conversation sessions |

![Worktree Management](/img/screenshot-worktree.png)

---

## Creating a Worktree

1. In the workspace sidebar, click the **+** button
2. Enter the new branch name
3. Select which branch to base it on (defaults to current branch)
4. Click **Create**

LingShu will automatically:
- Create a new Git branch
- Create an independent physical directory
- Switch to the new Worktree

### Worktree Directory Structure

```
project-directory/
├── .git/                    ← Shared Git data
├── main/                    ← Main branch Worktree
│   └── (project files)
├── feature-login/           ← Feature branch Worktree
│   └── (project files)
└── hotfix-bug-123/          ← Hotfix branch Worktree
    └── (project files)
```

---

## Switching Worktrees

1. View the Worktree list in the workspace sidebar
2. Click the target Worktree card
3. Editor, terminal, and Agent state switch automatically

### State Save and Restore

When switching Worktrees:

- **Current Worktree**: State is automatically saved (open files, cursor positions, terminal content)
- **Target Worktree**: State is automatically restored

This means you can switch between different branches at any time without losing any work state.

---

## Parallel Development

The core advantage of Worktree is supporting true parallel development:

```
Main branch (main)
├── feature/login     → Worktree A (independent directory + editor + terminal + Agent)
├── feature/dashboard → Worktree B (independent directory + editor + terminal + Agent)
└── hotfix/bug-123    → Worktree C (independent directory + editor + terminal + Agent)
```

### Use Cases

- **Feature Development**: Develop multiple features simultaneously without frequent switching
- **Bug Fixes**: Fix urgent bugs without interrupting current work
- **Code Review**: Review others' code while keeping your work unaffected
- **AI Parallelism**: Let different Agents work in parallel across different Worktrees

---

## Merging Worktrees

After completing feature development, merge the Worktree into the target branch:

1. Click the **Merge** button on the Worktree card
2. Select the target branch (e.g., `main`)
3. If there are conflicts, use the three-way merge editor to resolve them
4. Confirm the merge

### Three-Way Merge Editor

![Three-Way Merge](/img/feature-merge.png)

When merge conflicts occur, LingShu provides a three-way merge editor:

- **Left (Ours)**: Content from the current branch
- **Center (Result)**: Merge result
- **Right (Theirs)**: Content from the target branch

Operations:
- Click the left button: Accept current branch content
- Click the right button: Accept target branch content
- Edit the center area directly: Manually resolve conflicts

---

## Deleting a Worktree

Worktrees that are no longer needed can be deleted:

1. Click the **Delete** button on the Worktree card
2. Confirm the deletion

### Important Notes

- Deleting a Worktree will delete the corresponding physical directory
- The Git branch will **not** be deleted (you can recreate the Worktree later)
- Before deleting, make sure you have committed or merged any changes you want to keep

---

## Disk Space

### Worktree Space Usage

- Worktrees share the same `.git` directory
- Only working directory files take up additional space
- For typical projects, the additional space usage is minimal

### Cleanup Recommendations

- Regularly delete Worktrees that are no longer in use
- Clean up feature branches promptly after merging

---

## Related Documentation

- [Git Version Control](./git-version-control)
- [Agent Collaboration](./agent-collaboration)

---

*This document describes LingShu's Git Worktree management features.*
