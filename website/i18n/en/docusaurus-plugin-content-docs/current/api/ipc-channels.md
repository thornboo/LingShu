---
title: "IPC Channel List"
sidebar_label: "IPC Channel List"
---

# IPC Channel List

> Complete IPC Channel Reference | Last Updated: 2026-02-01

---

## Overview

LingShu uses Electron IPC for inter-process communication. All channel constants are defined in `src/shared/types/ipc.ts`, totaling **120+ channels**.

---

## Channel Naming Convention

```
<namespace>:<action>[-<qualifier>]

Examples:
git:status          # Git status
git:commit          # Git commit
terminal:create     # Create terminal
file:read           # Read file
```

---

## Git Channels

### Basic Operations

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:status` | Get repository status | `repoPath: string` | `GitStatus` |
| `git:commit` | Commit changes | `repoPath, message, options` | `void` |
| `git:push` | Push to remote | `repoPath, options` | `void` |
| `git:pull` | Pull updates | `repoPath, options` | `void` |
| `git:fetch` | Fetch remote updates | `repoPath` | `void` |
| `git:init` | Initialize repository | `repoPath` | `void` |

### Branch Management

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:branch:list` | List branches | `repoPath` | `Branch[]` |
| `git:branch:create` | Create branch | `repoPath, branchName, startPoint?` | `void` |
| `git:branch:checkout` | Switch branch | `repoPath, branchName` | `void` |

### Diff and Log

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:log` | Get commit history | `repoPath, options` | `Commit[]` |
| `git:diff` | Get diff | `repoPath, options` | `string` |
| `git:diff:stats` | Diff statistics | `repoPath` | `DiffStats` |
| `git:file-diff` | File diff | `repoPath, filePath` | `string` |
| `git:file-changes` | File change list | `repoPath` | `FileChange[]` |

### Staging Area Operations

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:stage` | Stage files | `repoPath, filePaths` | `void` |
| `git:unstage` | Unstage files | `repoPath, filePaths` | `void` |
| `git:discard` | Discard changes | `repoPath, filePaths` | `void` |

### Commit Details

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:commit:show` | Show commit | `repoPath, commitHash` | `CommitDetails` |
| `git:commit:files` | Commit file list | `repoPath, commitHash` | `string[]` |
| `git:commit:diff` | Commit diff | `repoPath, commitHash` | `string` |

### AI Assistance

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:generate-commit-msg` | Generate commit message | `repoPath, diff` | `string` |
| `git:generate-branch-name` | Generate branch name | `repoPath, description` | `string` |
| `git:code-review:start` | Start code review | `repoPath, options` | `void` |
| `git:code-review:stop` | Stop code review | `repoPath` | `void` |
| `git:code-review:data` | Review data push | - | `ReviewChunk` |

### GitHub Integration

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:gh:status` | GitHub CLI status | - | `boolean` |
| `git:pr:list` | PR list | `repoPath` | `PullRequest[]` |
| `git:pr:fetch` | Fetch PR | `repoPath, prNumber` | `void` |

### Clone

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `git:clone` | Clone repository | `url, targetPath, options` | `void` |
| `git:clone:progress` | Clone progress push | - | `CloneProgress` |
| `git:validate-url` | Validate URL | `url` | `boolean` |

---

## Worktree Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `worktree:list` | List Worktrees | `repoPath` | `Worktree[]` |
| `worktree:add` | Create Worktree | `repoPath, options` | `Worktree` |
| `worktree:remove` | Remove Worktree | `repoPath, worktreePath` | `void` |
| `worktree:activate` | Activate Worktree | `worktreePath` | `void` |
| `worktree:merge` | Merge Worktree | `repoPath, options` | `MergeResult` |
| `worktree:merge:state` | Merge state | `repoPath` | `MergeState` |
| `worktree:merge:conflicts` | Conflict list | `repoPath` | `ConflictFile[]` |
| `worktree:merge:conflictContent` | Conflict content | `repoPath, filePath` | `ConflictContent` |
| `worktree:merge:resolve` | Resolve conflict | `repoPath, filePath, resolution` | `void` |
| `worktree:merge:abort` | Abort merge | `repoPath` | `void` |
| `worktree:merge:continue` | Continue merge | `repoPath` | `void` |

---

## File Channels

### Read/Write Operations

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `file:read` | Read file | `filePath` | `string` |
| `file:write` | Write file | `filePath, content` | `void` |
| `file:create` | Create file | `filePath, content?` | `void` |
| `file:createDir` | Create directory | `dirPath` | `void` |
| `file:delete` | Delete file/directory | `path` | `void` |
| `file:exists` | Check existence | `path` | `boolean` |

### File Operations

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `file:rename` | Rename | `oldPath, newPath` | `void` |
| `file:move` | Move | `sourcePath, targetPath` | `void` |
| `file:copy` | Copy | `sourcePath, targetPath` | `void` |
| `file:batchMove` | Batch move | `operations` | `void` |
| `file:batchCopy` | Batch copy | `operations` | `void` |
| `file:checkConflicts` | Check conflicts | `operations` | `ConflictInfo[]` |
| `file:list` | List directory | `dirPath` | `FileInfo[]` |
| `file:revealInFileManager` | Reveal in file manager | `path` | `void` |

### File Watching

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `file:watch:start` | Start watching | `dirPath, options` | `void` |
| `file:watch:stop` | Stop watching | `dirPath` | `void` |
| `file:change` | File change push | - | `FileChangeEvent` |

---

## Terminal Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `terminal:create` | Create terminal | `options` | `string` (terminalId) |
| `terminal:write` | Write to terminal | `terminalId, data` | `void` |
| `terminal:resize` | Resize | `terminalId, cols, rows` | `void` |
| `terminal:destroy` | Destroy terminal | `terminalId` | `void` |
| `terminal:data` | Terminal output push | - | `{ id, data }` |
| `terminal:exit` | Terminal exit push | - | `{ id, exitCode }` |
| `terminal:getActivity` | Get activity status | `terminalId` | `boolean` |

---

## Agent Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `agent:list` | Get Agent list | - | `AgentInfo[]` |
| `agent:stop:notification` | Agent stop notification | - | `{ agentId }` |
| `agent:status:update` | Status update push | - | `AgentStatus` |

---

## App Control Channels

### Basic Controls

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `app:getPath` | Get app path | `name` | `string` |
| `app:openPath` | Open path | `path` | `void` |
| `app:setLanguage` | Set language | `language` | `void` |
| `app:setProxy` | Set proxy | `proxyUrl` | `void` |
| `app:testProxy` | Test proxy | `proxyUrl` | `boolean` |

### Window Close Flow

| Channel | Description | Direction |
|---------|-------------|-----------|
| `app:closeRequest` | Close request | Main → Renderer |
| `app:closeConfirm` | Confirm close | Renderer → Main |
| `app:closeResponse` | Close response | Renderer → Main |
| `app:closeSaveRequest` | Save request | Main → Renderer |
| `app:closeSaveResponse` | Save response | Renderer → Main |
| `app:updateAvailable` | Update available notification | Main → Renderer |

---

## Window Control Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `window:minimize` | Minimize | - | `void` |
| `window:maximize` | Maximize/Restore | - | `void` |
| `window:close` | Close window | - | `void` |
| `window:isMaximized` | Is maximized | - | `boolean` |
| `window:maximizedChanged` | Maximized state changed | - | `boolean` |
| `window:openDevTools` | Open developer tools | - | `void` |

---

## Dialog Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `dialog:openDirectory` | Open directory picker | `options` | `string \| null` |
| `dialog:openFile` | Open file picker | `options` | `string \| null` |

---

## Settings Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `settings:read` | Read settings | - | `Settings` |
| `settings:write` | Write settings | `settings` | `void` |

---

## Claude Provider Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `claude:provider:readSettings` | Read settings | - | `ClaudeSettings` |
| `claude:provider:apply` | Apply settings | `settings` | `void` |
| `claude:provider:settingsChanged` | Settings changed push | - | `ClaudeSettings` |
| `claude:provider:listBackups` | List backups | - | `Backup[]` |
| `claude:provider:restoreBackup` | Restore backup | `backupId` | `void` |
| `claude:provider:deleteBackup` | Delete backup | `backupId` | `void` |

---

## Codex Provider Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `codex:provider:readConfig` | Read config | - | `CodexConfig` |
| `codex:provider:apply` | Apply config | `config` | `void` |
| `codex:provider:configChanged` | Config changed push | - | `CodexConfig` |

---

## Gemini Provider Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `gemini:provider:readSettings` | Read settings | - | `GeminiSettings` |
| `gemini:provider:apply` | Apply settings | `settings` | `void` |
| `gemini:provider:settingsChanged` | Settings changed push | - | `GeminiSettings` |

---

## MCP Management Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `claude:mcp:read` | Read MCP config | - | `McpConfig` |
| `claude:mcp:sync` | Sync MCP config | `config` | `void` |
| `claude:mcp:upsert` | Update/Insert server | `serverName, config` | `void` |
| `claude:mcp:delete` | Delete server | `serverName` | `void` |

---

## Prompts Management Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `claude:prompts:read` | Read Prompts | - | `Prompts` |
| `claude:prompts:write` | Write Prompts | `prompts` | `void` |
| `claude:prompts:backup` | Backup Prompts | - | `void` |

---

## Plugins Management Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `claude:plugins:list` | List installed plugins | - | `Plugin[]` |
| `claude:plugins:setEnabled` | Enable/Disable plugin | `pluginId, enabled` | `void` |
| `claude:plugins:available` | Available plugins list | - | `Plugin[]` |
| `claude:plugins:install` | Install plugin | `pluginId` | `void` |
| `claude:plugins:uninstall` | Uninstall plugin | `pluginId` | `void` |
| `claude:plugins:marketplaces:list` | Marketplace list | - | `Marketplace[]` |
| `claude:plugins:marketplaces:add` | Add marketplace | `url` | `void` |
| `claude:plugins:marketplaces:remove` | Remove marketplace | `url` | `void` |
| `claude:plugins:marketplaces:refresh` | Refresh marketplace | - | `void` |

---

## MCP Bridge Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `mcp:bridge:setEnabled` | Enable/Disable bridge | `enabled` | `void` |
| `mcp:bridge:getStatus` | Get bridge status | - | `BridgeStatus` |
| `mcp:selection:changed` | Selection changed push | - | `Selection` |
| `mcp:at:mentioned` | @mention push | - | `Mention` |
| `mcp:stopHook:set` | Set stop hook | `callback` | `void` |
| `mcp:statusLineHook:set` | Set status line hook | `callback` | `void` |
| `mcp:statusLineHook:status` | Status line hook status | - | `HookStatus` |

---

## Search Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `search:files` | Search file names | `query, options` | `SearchResult[]` |
| `search:content` | Search file content | `query, options` | `SearchResult[]` |

---

## CLI Tool Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `cli:detect` | Detect all CLIs | - | `CliStatus[]` |
| `cli:detectOne` | Detect single CLI | `cliName` | `CliStatus` |
| `cli:install:status` | Installation status | `cliName` | `InstallStatus` |
| `cli:install` | Install CLI | `cliName` | `void` |
| `cli:uninstall` | Uninstall CLI | `cliName` | `void` |

---

## Shell Detection Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `shell:detect` | Detect available shells | - | `ShellInfo[]` |
| `shell:resolveForCommand` | Resolve shell for command | `command` | `ShellInfo` |

---

## Updater Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `updater:check` | Check for updates | - | `UpdateInfo` |
| `updater:downloadUpdate` | Download update | - | `void` |
| `updater:quitAndInstall` | Quit and install | - | `void` |
| `updater:status` | Update status push | - | `UpdateStatus` |
| `updater:setAutoUpdateEnabled` | Set auto update | `enabled` | `void` |

---

## Hapi Remote Sharing Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `hapi:checkGlobal` | Check global installation | - | `boolean` |
| `happy:checkGlobal` | Check Happy global installation | - | `boolean` |
| `hapi:start` | Start service | `options` | `void` |
| `hapi:stop` | Stop service | - | `void` |
| `hapi:restart` | Restart service | - | `void` |
| `hapi:getStatus` | Get status | - | `HapiStatus` |
| `hapi:statusChanged` | Status changed push | - | `HapiStatus` |

---

## Cloudflared Tunnel Channels

| Channel | Description | Parameters | Return Value |
|---------|-------------|------------|--------------|
| `cloudflared:check` | Check installation | - | `boolean` |
| `cloudflared:install` | Install | - | `void` |
| `cloudflared:start` | Start tunnel | `options` | `void` |
| `cloudflared:stop` | Stop tunnel | - | `void` |
| `cloudflared:getStatus` | Get status | - | `TunnelStatus` |
| `cloudflared:statusChanged` | Status changed push | - | `TunnelStatus` |

---

## Related Documents

- [IPC Communication Design](../architecture/ipc-communication-design)
- [Type Definitions](./type-definitions)

---

*This document lists the complete reference of all IPC channels in LingShu.*
