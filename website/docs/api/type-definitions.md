---
title: "类型定义"
sidebar_label: "类型定义"
---

# 类型定义

> 共享类型模块参考 | 最后更新：2026-02-01

---

## 概述

灵枢的类型定义位于 `src/shared/types/`，包含 **18 个类型模块**，在主进程和渲染进程之间共享。

---

## 模块列表

| 模块 | 文件 | 说明 |
|------|------|------|
| Agent | `agent.ts` | Agent 相关类型 |
| AI | `ai.ts` | AI 配置类型 |
| App | `app.ts` | 应用相关类型 |
| Claude | `claude.ts` | Claude 配置类型 |
| CLI | `cli.ts` | CLI 工具类型 |
| Codex | `codex.ts` | Codex 配置类型 |
| File | `file.ts` | 文件操作类型 |
| Gemini | `gemini.ts` | Gemini 配置类型 |
| Git | `git.ts` | Git 操作类型 |
| IPC | `ipc.ts` | IPC 通道常量 |
| MCP | `mcp.ts` | MCP 服务器类型 |
| Plugins | `plugins.ts` | 插件系统类型 |
| Preset | `preset.ts` | 预设配置类型 |
| Prompts | `prompts.ts` | Prompts 配置类型 |
| Search | `search.ts` | 搜索结果类型 |
| Shell | `shell.ts` | Shell 检测类型 |
| Terminal | `terminal.ts` | 终端相关类型 |
| Worktree | `worktree.ts` | Worktree 类型 |

---

## Agent 类型

文件：`src/shared/types/agent.ts`

```typescript
// Agent 类型枚举
export type AgentType = 'claude' | 'codex' | 'gemini';

// Agent 信息
export interface AgentInfo {
  id: string;
  type: AgentType;
  name: string;
  version?: string;
  available: boolean;
}

// Agent 状态
export interface AgentStatus {
  id: string;
  running: boolean;
  progress?: number;
  message?: string;
}
```

---

## AI 类型

文件：`src/shared/types/ai.ts`

```typescript
// AI 提供商
export type AIProvider = 'anthropic' | 'openai' | 'google' | 'custom';

// AI 配置
export interface AIConfig {
  provider: AIProvider;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
}
```

---

## Claude 类型

文件：`src/shared/types/claude.ts`

```typescript
// Claude 设置
export interface ClaudeSettings {
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

// Claude Provider 配置
export interface ClaudeProviderConfig {
  name: string;
  settings: ClaudeSettings;
  isActive: boolean;
}

// 备份信息
export interface ClaudeBackup {
  id: string;
  timestamp: number;
  name: string;
  settings: ClaudeSettings;
}
```

---

## Codex 类型

文件：`src/shared/types/codex.ts`

```typescript
// Codex 配置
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

// Codex Provider 配置
export interface CodexProviderConfig {
  name?: string;
  baseURL?: string;
  envKey?: string;
}
```

---

## Gemini 类型

文件：`src/shared/types/gemini.ts`

```typescript
// Gemini 设置
export interface GeminiSettings {
  apiKey?: string;
  model?: string;
}
```

---

## Git 类型

文件：`src/shared/types/git.ts`

```typescript
// Git 状态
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

// 文件变更
export interface FileChange {
  path: string;
  status: FileStatus;
  staged: boolean;
}

// 文件状态
export type FileStatus =
  | 'added'
  | 'modified'
  | 'deleted'
  | 'renamed'
  | 'copied'
  | 'untracked'
  | 'conflicted';

// 提交信息
export interface Commit {
  hash: string;
  message: string;
  author: string;
  email: string;
  date: string;
  parentHashes: string[];
}

// 分支信息
export interface Branch {
  name: string;
  current: boolean;
  remote?: string;
  tracking?: string;
}

// 差异统计
export interface DiffStats {
  files: number;
  insertions: number;
  deletions: number;
}
```

---

## Worktree 类型

文件：`src/shared/types/worktree.ts`

```typescript
// Worktree 信息
export interface Worktree {
  path: string;
  head: string;
  branch: string | null;
  isMain: boolean;
  isBare: boolean;
  locked: boolean;
  prunable: boolean;
}

// 创建 Worktree 选项
export interface CreateWorktreeOptions {
  branch: string;
  path?: string;
  createBranch?: boolean;
  startPoint?: string;
}

// 合并结果
export interface MergeResult {
  success: boolean;
  conflicts?: string[];
  message?: string;
}

// 合并状态
export interface MergeState {
  inProgress: boolean;
  source?: string;
  target?: string;
  conflicts: string[];
}

// 冲突内容
export interface ConflictContent {
  ours: string;
  theirs: string;
  base: string;
  merged?: string;
}
```

---

## File 类型

文件：`src/shared/types/file.ts`

```typescript
// 文件信息
export interface FileInfo {
  name: string;
  path: string;
  isDirectory: boolean;
  size?: number;
  mtime?: number;
}

// 文件变更事件
export interface FileChangeEvent {
  type: 'add' | 'change' | 'unlink' | 'addDir' | 'unlinkDir';
  path: string;
}
```

---

## MCP 类型

文件：`src/shared/types/mcp.ts`

```typescript
// MCP 服务器配置
export interface McpServerConfig {
  command: string;
  args?: string[];
  env?: Record<string, string>;
  disabled?: boolean;
}

// MCP 配置
export interface McpConfig {
  mcpServers: Record<string, McpServerConfig>;
}

// MCP 桥接状态
export interface McpBridgeStatus {
  enabled: boolean;
  connected: boolean;
  port?: number;
}
```

---

## Plugins 类型

文件：`src/shared/types/plugins.ts`

```typescript
// 插件信息
export interface Plugin {
  id: string;
  name: string;
  version: string;
  description?: string;
  author?: string;
  enabled: boolean;
  installed: boolean;
}

// 插件市场
export interface Marketplace {
  url: string;
  name: string;
  plugins: Plugin[];
}
```

---

## Preset 类型

文件：`src/shared/types/preset.ts`

```typescript
// 预设配置
export interface Preset {
  id: string;
  name: string;
  description?: string;
  provider: string;
  settings: Record<string, unknown>;
}

// 预设分类
export interface PresetCategory {
  id: string;
  name: string;
  presets: Preset[];
}
```

---

## Prompts 类型

文件：`src/shared/types/prompts.ts`

```typescript
// Prompts 配置
export interface PromptsConfig {
  prompts: Prompt[];
}

// 单个 Prompt
export interface Prompt {
  id: string;
  name: string;
  content: string;
  category?: string;
}
```

---

## Search 类型

文件：`src/shared/types/search.ts`

```typescript
// 搜索结果
export interface SearchResult {
  path: string;
  name: string;
  matches?: SearchMatch[];
}

// 搜索匹配
export interface SearchMatch {
  line: number;
  column: number;
  text: string;
  context?: string;
}

// 搜索选项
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

## Shell 类型

文件：`src/shared/types/shell.ts`

```typescript
// Shell 信息
export interface ShellInfo {
  name: string;
  path: string;
  args?: string[];
  available: boolean;
}
```

---

## Terminal 类型

文件：`src/shared/types/terminal.ts`

```typescript
// 终端创建选项
export interface TerminalOptions {
  cwd?: string;
  shell?: string;
  env?: Record<string, string>;
  cols?: number;
  rows?: number;
}

// 终端信息
export interface TerminalInfo {
  id: string;
  cwd: string;
  shell: string;
  active: boolean;
}
```

---

## CLI 类型

文件：`src/shared/types/cli.ts`

```typescript
// CLI 状态
export interface CliStatus {
  name: string;
  installed: boolean;
  version?: string;
  path?: string;
}

// CLI 安装状态
export interface CliInstallStatus {
  name: string;
  status: 'pending' | 'installing' | 'installed' | 'failed';
  progress?: number;
  error?: string;
}
```

---

## App 类型

文件：`src/shared/types/app.ts`

```typescript
// 应用路径名称
export type AppPathName =
  | 'home'
  | 'appData'
  | 'userData'
  | 'temp'
  | 'desktop'
  | 'documents';

// 更新信息
export interface UpdateInfo {
  version: string;
  releaseDate: string;
  releaseNotes?: string;
}

// 更新状态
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

## IPC 通道常量

文件：`src/shared/types/ipc.ts`

详见 [IPC通道列表](./ipc-channels)。

---

## 类型导出

文件：`src/shared/types/index.ts`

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

## 使用示例

```typescript
// 导入类型
import type {
  GitStatus,
  Worktree,
  ClaudeSettings
} from '@/shared/types';

// 使用类型
const status: GitStatus = await window.api.git.status(repoPath);
const worktrees: Worktree[] = await window.api.worktree.list(repoPath);
```

---

## 相关文档

- [IPC通道列表](./ipc-channels)
- [状态管理](./state-management)

---

*本文档列出灵枢所有共享类型定义的参考。*
