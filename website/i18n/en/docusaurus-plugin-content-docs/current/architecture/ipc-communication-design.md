---
title: "IPC Communication Design"
sidebar_label: "IPC Communication Design"
---

# IPC Communication Design

> IPC Communication Mechanism Details | Last Updated: 2026-02-01

---

## Overview

LingShu uses Electron's IPC (Inter-Process Communication) mechanism for communication between the renderer process and main process. The preload script serves as the secure bridging layer.

---

## IPC Module Architecture

LingShu has **18 IPC handler modules**, uniformly registered in `src/main/ipc/index.ts`:

```
src/main/ipc/
├── index.ts            # Unified Registration Entry
├── git.ts              # Git Operations (20+ channels)
├── worktree.ts         # Worktree Management (10+ channels)
├── terminal.ts         # Terminal Control (6 channels)
├── files.ts            # File System (15+ channels)
├── settings.ts         # Settings Persistence (2 channels)
├── app.ts              # Application Control (8 channels)
├── window.ts           # Window Management (6 channels)
├── dialog.ts           # File Dialogs (2 channels)
├── notification.ts     # Notification System (4 channels)
├── shell.ts            # Shell Detection (2 channels)
├── agent.ts            # Agent Registration (1 channel)
├── cli.ts              # CLI Tools (4 channels)
├── updater.ts          # Auto Update (5 channels)
├── claudeProvider.ts   # Claude API Configuration (4 channels)
├── claudeConfig.ts     # MCP/Prompts/Plugins/Hooks (15+ channels)
├── codexProvider.ts    # Codex Configuration (3 channels)
├── geminiProvider.ts   # Gemini Configuration (3 channels)
├── search.ts           # Search Functionality (2 channels)
└── hapi.ts             # Hapi Integration (7 channels)
```

---

## Communication Patterns

### Request-Response Pattern (Synchronous Call)

```typescript
// Renderer Process
const result = await window.api.git.status(repoPath);

// Preload Layer
ipcRenderer.invoke('git:status', repoPath);

// Main Process
ipcMain.handle('git:status', async (event, repoPath) => {
  return await gitService.status(repoPath);
});
```

### Push Pattern (Event Notification)

```typescript
// Main Process
webContents.send('file:changed', { path, type });

// Renderer Process
window.api.file.onChanged((data) => {
  // Handle file change
});

// Preload Layer
ipcRenderer.on('file:changed', (event, data) => callback(data));
```

### Bidirectional Bridge Pattern (WebSocket)

```
Renderer ↔ IPC ↔ ClaudeIdeBridge ↔ WebSocket ↔ Claude Code
```

---

## Preload Layer API

The preload script (`src/preload/index.ts`) is approximately 760 lines of code, exposing secure APIs through `contextBridge`.

### API Namespaces

| Namespace | Method Count | Responsibility |
|-----------|--------------|----------------|
| `git` | 30+ | Git Version Control (status/commit/push/diff/log...) |
| `worktree` | 8 | Worktree CRUD + Merge |
| `file` | 20+ | File Read/Write + Directory Operations |
| `terminal` | 6 | Terminal Create/Write/Destroy |
| `agent` | 3 | Agent List/Status/Notification |
| `app` | 6 | Application Control (Restart/Exit/Version) |
| `dialog` | 2 | File Selection Dialogs |
| `settings` | 2 | Settings Read/Write |
| `window` | 6 | Window Control (Maximize/Minimize/Fullscreen) |
| `notification` | 4 | System Notifications |
| `updater` | 6 | Auto Update |
| `claudeProvider` | 6 | Claude API Configuration |
| `claudeConfig` | 15+ | MCP/Prompts/Plugins/Hooks Configuration |
| `codexProvider` | 3 | Codex API Configuration |
| `geminiProvider` | 3 | Gemini API Configuration |
| `mcp` | 7 | MCP Bridging |
| `search` | 2 | Full-Text Search |
| `hapi` | 7 | Hapi Remote Sharing |
| `cloudflared` | 6 | Cloudflare Tunnel |
| `shell` | 4 | Shell Detection and Tools |
| `cli` | 4 | CLI Tool Detection/Installation |
| `env` | 3 | Environment Variables (platform/arch/version) |

---

## Core IPC Channel Reference

### Git Channels

| Channel | Direction | Description |
|---------|-----------|-------------|
| `git:status` | invoke | Get Git status |
| `git:diff` | invoke | Get diff |
| `git:commit` | invoke | Commit changes |
| `git:push` | invoke | Push to remote |
| `git:pull` | invoke | Pull updates |
| `git:log` | invoke | Get commit history |
| `git:generate-commit-msg` | invoke | AI-generated commit message |
| `git:code-review-start` | invoke | Start streaming code review |

### Terminal Channels

| Channel | Direction | Description |
|---------|-----------|-------------|
| `terminal:create` | invoke | Create terminal instance |
| `terminal:write` | invoke | Write to terminal |
| `terminal:resize` | invoke | Resize terminal |
| `terminal:destroy` | invoke | Destroy terminal |
| `terminal:data` | push | Terminal output data |
| `terminal:exit` | push | Terminal exit event |

### File Channels

| Channel | Direction | Description |
|---------|-----------|-------------|
| `file:read` | invoke | Read file content |
| `file:write` | invoke | Write file |
| `file:list` | invoke | List directory |
| `file:watch` | invoke | Start file monitoring |
| `file:changed` | push | File change notification |

### Worktree Channels

| Channel | Direction | Description |
|---------|-----------|-------------|
| `worktree:list` | invoke | List all Worktrees |
| `worktree:create` | invoke | Create Worktree |
| `worktree:remove` | invoke | Remove Worktree |
| `worktree:activate` | invoke | Activate Worktree |
| `worktree:merge` | invoke | Merge Worktree |

---

## Channel Naming Convention

```
<namespace>:<action>[-<qualifier>]

Examples:
git:status          # Git status
git:commit          # Git commit
terminal:create     # Create terminal
terminal:data       # Terminal data
file:read           # Read file
file:changed        # File change event
```

---

## Steps to Add New IPC Channel

1. **Define Channel Constant**: `src/shared/types/ipc.ts`
   ```typescript
   export const IPC_CHANNELS = {
     MY_NEW_CHANNEL: 'my:new-channel',
   };
   ```

2. **Implement Handler**: `src/main/ipc/my.ts`
   ```typescript
   ipcMain.handle(IPC_CHANNELS.MY_NEW_CHANNEL, async (event, args) => {
     // Implementation logic
   });
   ```

3. **Expose API**: `src/preload/index.ts`
   ```typescript
   my: {
     newAction: (args) => ipcRenderer.invoke(IPC_CHANNELS.MY_NEW_CHANNEL, args),
   }
   ```

4. **Renderer Process Call**
   ```typescript
   const result = await window.api.my.newAction(args);
   ```

---

## Security Considerations

1. **Principle of Least Privilege**: Only expose necessary APIs
2. **Parameter Validation**: Main process validates all incoming parameters
3. **Path Whitelist**: Git operations restricted to authorized directories
4. **Avoid nodeIntegration**: Always use preload bridging

---

## Related Documentation

- [System Architecture](./system-architecture)
- [Main Process Architecture](./main-process-architecture)

---

*This document describes the IPC communication design of LingShu.*
