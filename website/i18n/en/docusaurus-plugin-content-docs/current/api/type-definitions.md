---
title: "Type Definitions"
sidebar_label: "Type Definitions"
---

# Type Definitions

> Shared Type Module Reference | Last Updated: 2026-02-01

---

## Overview

LingShu's type definitions are located in `src/shared/types/`, containing **18 type modules** shared between the main process and renderer process.

---

## Module List

| Module | File | Description |
|--------|------|-------------|
| Agent | `agent.ts` | Agent-related types |
| AI | `ai.ts` | AI configuration types |
| App | `app.ts` | Application-related types |
| Claude | `claude.ts` | Claude configuration types |
| CLI | `cli.ts` | CLI tool types |
| Codex | `codex.ts` | Codex configuration types |
| File | `file.ts` | File operation types |
| Gemini | `gemini.ts` | Gemini configuration types |
| Git | `git.ts` | Git operation types |
| IPC | `ipc.ts` | IPC channel constants |
| MCP | `mcp.ts` | MCP server types |
| Plugins | `plugins.ts` | Plugin system types |
| Preset | `preset.ts` | Preset configuration types |
| Prompts | `prompts.ts` | Prompts configuration types |
| Search | `search.ts` | Search result types |
| Shell | `shell.ts` | Shell detection types |
| Terminal | `terminal.ts` | Terminal-related types |
| Worktree | `worktree.ts` | Worktree types |

---

## Agent Types

File: `src/shared/types/agent.ts`

```typescript
// Agent type enum
export type AgentType = 'claude' | 'codex' | 'gemini';

// Agent info
export interface AgentInfo {
  id: string;
  type: AgentType;
  name: string;
  version?: string;
  available: boolean;
}

// Agent status
export interface AgentStatus {
  id: string;
  running: boolean;
  progress?: number;
  message?: string;
}
```

---

## AI Types

File: `src/shared/types/ai.ts`

```typescript
// AI provider
export type AIProvider = 'anthropic' | 'openai' | 'google' | 'custom';

// AI configuration
export interface AIConfig {
  provider: AIProvider;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
}
```

---

## Claude Types

File: `src/shared/types/claude.ts`

```typescript
// Claude settings
export interface ClaudeSettings {
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

// Claude Provider configuration
export interface ClaudeProviderConfig {
  name: string;
  settings: ClaudeSettings;
  isActive: boolean;
}

// Backup info
export interface ClaudeBackup {
  id: string;
  timestamp: number;
  name: string;
  settings: ClaudeSettings;
}
```

---

## Codex Types

File: `src/shared/types/codex.ts`

```typescript
// Codex configuration
export interface CodexConfig {
  provider?: string;
  model?: string;
  apiKey?: string;
  baseUrl?: string;
  approvalMode?: 'suggest' | 'auto-edit' | 'full-auto';
  fullAutoErrorMode?: 'ask-user' | 'ignore-and-continue';
  notify?: boolean;
  providers?: Record<string, CodexProviderConfig>;
}

// Codex Provider configuration
export interface CodexProviderConfig {
  name?: string;
  baseURL?: string;
  envKey?: string;
}
```

---

## Gemini Types

File: `src/shared/types/gemini.ts`

```typescript
// Gemini settings
export interface GeminiSettings {
  apiKey?: string;
  model?: string;
}
```

---

## Git Types

File: `src/shared/types/git.ts`

```typescript
// Git status
export interface GitStatus {
  current: string | null;
  tracking: string | null;
  ahead: number;
  behind: number;
  staged: FileChange[];
  unstaged: FileChange[];
  untracked: string[];
  conflicted: string[];
}

// File change
export interface FileChange {
  path: string;
  status: FileStatus;
  staged: boolean;
}

// File status
export type FileStatus =
  | 'added'
  | 'modified'
  | 'deleted'
  | 'renamed'
  | 'copied'
  | 'untracked'
  | 'conflicted';

// Commit info
export interface Commit {
  hash: string;
  message: string;
  author: string;
  email: string;
  date: string;
  parentHashes: string[];
}

// Branch info
export interface Branch {
  name: string;
  current: boolean;
  remote?: string;
  tracking?: string;
}

// Diff statistics
export interface DiffStats {
  files: number;
  insertions: number;
  deletions: number;
}
```

---

## Worktree Types

File: `src/shared/types/worktree.ts`

```typescript
// Worktree info
export interface Worktree {
  path: string;
  head: string;
  branch: string | null;
  isMain: boolean;
  isBare: boolean;
  locked: boolean;
  prunable: boolean;
}

// Create Worktree options
export interface CreateWorktreeOptions {
  branch: string;
  path?: string;
  createBranch?: boolean;
  startPoint?: string;
}

// Merge result
export interface MergeResult {
  success: boolean;
  conflicts?: string[];
  message?: string;
}

// Merge state
export interface MergeState {
  inProgress: boolean;
  source?: string;
  target?: string;
  conflicts: string[];
}

// Conflict content
export interface ConflictContent {
  ours: string;
  theirs: string;
  base: string;
  merged?: string;
}
```

---

## File Types

File: `src/shared/types/file.ts`

```typescript
// File info
export interface FileInfo {
  name: string;
  path: string;
  isDirectory: boolean;
  size?: number;
  mtime?: number;
}

// File change event
export interface FileChangeEvent {
  type: 'add' | 'change' | 'unlink' | 'addDir' | 'unlinkDir';
  path: string;
}
```

---

## MCP Types

File: `src/shared/types/mcp.ts`

```typescript
// MCP server configuration
export interface McpServerConfig {
  command: string;
  args?: string[];
  env?: Record<string, string>;
  disabled?: boolean;
}

// MCP configuration
export interface McpConfig {
  mcpServers: Record<string, McpServerConfig>;
}

// MCP bridge status
export interface McpBridgeStatus {
  enabled: boolean;
  connected: boolean;
  port?: number;
}
```

---

## Plugins Types

File: `src/shared/types/plugins.ts`

```typescript
// Plugin info
export interface Plugin {
  id: string;
  name: string;
  version: string;
  description?: string;
  author?: string;
  enabled: boolean;
  installed: boolean;
}

// Plugin marketplace
export interface Marketplace {
  url: string;
  name: string;
  plugins: Plugin[];
}
```

---

## Preset Types

File: `src/shared/types/preset.ts`

```typescript
// Preset configuration
export interface Preset {
  id: string;
  name: string;
  description?: string;
  provider: string;
  settings: Record<string, unknown>;
}

// Preset category
export interface PresetCategory {
  id: string;
  name: string;
  presets: Preset[];
}
```

---

## Prompts Types

File: `src/shared/types/prompts.ts`

```typescript
// Prompts configuration
export interface PromptsConfig {
  prompts: Prompt[];
}

// Single Prompt
export interface Prompt {
  id: string;
  name: string;
  content: string;
  category?: string;
}
```

---

## Search Types

File: `src/shared/types/search.ts`

```typescript
// Search result
export interface SearchResult {
  path: string;
  name: string;
  matches?: SearchMatch[];
}

// Search match
export interface SearchMatch {
  line: number;
  column: number;
  text: string;
  context?: string;
}

// Search options
export interface SearchOptions {
  query: string;
  caseSensitive?: boolean;
  regex?: boolean;
  include?: string[];
  exclude?: string[];
  maxResults?: number;
}
```

---

## Shell Types

File: `src/shared/types/shell.ts`

```typescript
// Shell info
export interface ShellInfo {
  name: string;
  path: string;
  args?: string[];
  available: boolean;
}
```

---

## Terminal Types

File: `src/shared/types/terminal.ts`

```typescript
// Terminal creation options
export interface TerminalOptions {
  cwd?: string;
  shell?: string;
  env?: Record<string, string>;
  cols?: number;
  rows?: number;
}

// Terminal info
export interface TerminalInfo {
  id: string;
  cwd: string;
  shell: string;
  active: boolean;
}
```

---

## CLI Types

File: `src/shared/types/cli.ts`

```typescript
// CLI status
export interface CliStatus {
  name: string;
  installed: boolean;
  version?: string;
  path?: string;
}

// CLI installation status
export interface CliInstallStatus {
  name: string;
  status: 'pending' | 'installing' | 'installed' | 'failed';
  progress?: number;
  error?: string;
}
```

---

## App Types

File: `src/shared/types/app.ts`

```typescript
// App path names
export type AppPathName =
  | 'home'
  | 'appData'
  | 'userData'
  | 'temp'
  | 'desktop'
  | 'documents';

// Update info
export interface UpdateInfo {
  version: string;
  releaseDate: string;
  releaseNotes?: string;
}

// Update status
export interface UpdateStatus {
  checking: boolean;
  available: boolean;
  downloading: boolean;
  downloaded: boolean;
  progress?: number;
  error?: string;
}
```

---

## IPC Channel Constants

File: `src/shared/types/ipc.ts`

See [IPC Channel List](./ipc-channels) for details.

---

## Type Exports

File: `src/shared/types/index.ts`

```typescript
export * from './agent';
export * from './ai';
export * from './app';
export * from './claude';
export * from './cli';
export * from './codex';
export * from './file';
export * from './gemini';
export * from './git';
export * from './ipc';
export * from './mcp';
export * from './plugins';
export * from './preset';
export * from './prompts';
export * from './search';
export * from './shell';
export * from './terminal';
export * from './worktree';
```

---

## Usage Examples

```typescript
// Import types
import type {
  GitStatus,
  Worktree,
  ClaudeSettings
} from '@/shared/types';

// Use types
const status: GitStatus = await window.api.git.status(repoPath);
const worktrees: Worktree[] = await window.api.worktree.list(repoPath);
```

---

## Related Documents

- [IPC Channel List](./ipc-channels)
- [State Management](./state-management)

---

*This document lists the reference for all shared type definitions in LingShu.*
