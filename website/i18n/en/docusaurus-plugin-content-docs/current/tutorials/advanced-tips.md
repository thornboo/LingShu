---
title: "Advanced Tips"
sidebar_label: "Advanced Tips"
---

# Advanced Tips

> Advanced Usage Tips | Last Updated: 2026-02-01

---

## Overview

This document describes advanced usage tips for LingShu to help improve your development efficiency.

---

## Agent Advanced Tips

### Effective Prompts

#### Be Clear About Goals

```
❌ Help me change the code
✅ Help me modify the formatDate function in src/utils/date.ts to support custom format parameters
```

#### Provide Context

```
❌ There's an error here
✅ When running npm test, I get: TypeError: Cannot read property 'map' of undefined
   It occurs at src/components/List.tsx line 42
```

#### Execute Step by Step

For complex tasks, have the Agent execute in steps:

```
Step 1: Analyze all API call patterns in the src/api/ directory
Step 2: Find API calls without error handling
Step 3: Add try-catch error handling to each API call
```

### Using @mention

Claude Code supports @mention syntax:

```
Please look at @src/main/index.ts and explain its startup flow
```

### Leveraging IDE Bridge

Claude Code can perceive your editor state:

1. Select a piece of code
2. In the Agent panel, say "Explain the code I've selected"
3. Claude automatically understands the selection content

---

## Multi-Agent Collaboration

### Parallel Development

Use Worktree isolation to let different Agents work in parallel:

```
Worktree: feature/login
  └── Claude Code developing login feature

Worktree: feature/dashboard
  └── Claude Code developing dashboard

Worktree: feature/api
  └── Codex CLI developing API layer
```

### Agent Selection Strategy

- **Claude Code**: Complex logic, needs context understanding
- **Codex CLI**: Code generation, quick implementation
- **Gemini CLI**: Q&A, documentation generation

---

## Worktree Advanced

### Long-term Branch Management

For long-term maintained branches, keep Worktrees persistent:

```
main/           ← Main branch, always ready to switch
develop/        ← Development branch
feature/xxx/    ← Temporary feature branch
```

### Code Review Workflow

1. Keep current work in Worktree A
2. Create Worktree B and switch to the branch to be reviewed
3. Review code in Worktree B
4. Switch back to Worktree A to continue working

### Quick Fix Workflow

When urgent fixes are needed while developing features:

1. Current work is automatically saved in Worktree A
2. Create Worktree B (based on main)
3. Fix the bug and commit
4. Switch back to Worktree A to continue feature development

---

## Editor Advanced

### Multi-cursor Editing

- `Alt + Click`: Add cursor
- `Cmd/Ctrl + D`: Select next occurrence of the same word
- `Cmd/Ctrl + Shift + L`: Select all occurrences of the same word

### Code Folding

- `Cmd/Ctrl + Shift + [`: Fold current region
- `Cmd/Ctrl + Shift + ]`: Unfold current region
- `Cmd/Ctrl + K, Cmd/Ctrl + 0`: Fold all
- `Cmd/Ctrl + K, Cmd/Ctrl + J`: Unfold all

### Quick Navigation

- `Cmd/Ctrl + G`: Go to line
- `Cmd/Ctrl + P`: Quick open file
- `Cmd/Ctrl + Shift + O`: Go to symbol

---

## Terminal Advanced

### Link Navigation

File paths in the terminal can be clicked to navigate:

```bash
npm run build
# Output: Error at src/main/index.ts:42:10
#         Clicking this path opens the file and navigates to line 42
```

### Command History

- `↑` / `↓`: Browse command history
- `Ctrl + R`: Search command history

### Quick Terminal

When you don't want to switch panels, use the quick terminal in the Agent panel:

1. Click the terminal button at the bottom of the Agent panel
2. Execute commands
3. Close

---

## Git Advanced

### AI Commit Messages

After staging files, click the AI icon to auto-generate standardized commit messages:

```
feat(auth): add login form validation

- Add email format validation
- Add password strength check
- Add error message display
```

### AI Branch Names

When creating a branch, describe the feature to have AI generate a standardized branch name:

```
Input: User login form validation
Output: feature/login-form-validation
```

### Viewing Diffs

Click a changed file to view detailed differences:

- Red background: Deleted lines
- Green background: Added lines
- Line numbers help locate positions

---

## Settings Optimization

### Auto Save

Enable auto-save in **Settings → Editor Settings** to avoid forgetting to save.

### Floating Settings Window

Switch the settings window to floating mode to adjust configuration while editing.

### Shortcut Customization

Customize shortcuts for common operations in **Settings → Shortcut Settings**.

---

## Efficiency Tips

### Build Habits

1. One Worktree per feature
2. Frequent small commits
3. Use AI to generate commit messages
4. Let the Agent write repetitive code for you

### Keyboard First

- Use shortcuts to switch panels
- Use `Cmd/Ctrl + P` to quickly open files
- Use terminal to execute commands instead of GUI operations

### Division of Labor

- Have AI analyze complex logic
- Have AI generate simple, repetitive code
- Manually review AI output

---

## Related Documentation

- [Basic Operations](./basic-operations)
- [Keyboard Shortcuts](./shortcuts)

---

*This document describes advanced usage tips for LingShu.*
