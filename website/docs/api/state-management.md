---
title: "状态管理"
sidebar_label: "状态管理"
---

# 状态管理

> Zustand Store API 参考 | 最后更新：2026-02-01

---

## 概述

灵枢使用 **Zustand** 作为状态管理库，共有 **15 个 Store**，按功能领域隔离。Store 文件位于 `src/renderer/stores/`。

---

## Store 列表

| Store | 文件 | 说明 | 持久化 |
|-------|------|------|--------|
| `useSettingsStore` | `settings.ts` | 全局设置 | ✅ Electron IPC |
| `useAgentSessionsStore` | `agentSessions.ts` | Agent 会话 | ✅ LocalStorage |
| `useAgentStatusStore` | `agentStatus.ts` | Agent 状态 | ❌ |
| `useEditorStore` | `editor.ts` | 编辑器状态 | ❌ |
| `useTerminalStore` | `terminal.ts` | 终端会话 | ❌ |
| `useWorktreeStore` | `worktree.ts` | Worktree 信息 | ❌ |
| `useWorktreeActivityStore` | `worktreeActivity.ts` | Worktree 活动 | ❌ |
| `useRepositoryStore` | `repository.ts` | 仓库信息 | ❌ |
| `useNavigationStore` | `navigation.ts` | 导航状态 | ❌ |
| `useSourceControlStore` | `sourceControl.ts` | 版本控制 | ❌ |
| `useCodeReviewContinueStore` | `codeReviewContinue.ts` | 代码审查 | ❌ |
| `useCloneTasksStore` | `cloneTasks.ts` | 克隆任务 | ❌ |
| `useTerminalWriteStore` | `terminalWrite.ts` | 终端写入 | ❌ |
| `useUnsavedPromptStore` | `unsavedPrompt.ts` | 未保存提示 | ❌ |
| `useInitScriptStore` | `initScript.ts` | 初始化脚本 | ❌ |

---

## Settings Store

文件：`src/renderer/stores/settings.ts` (~1200 行)

全局设置管理，使用 Electron IPC 持久化到 JSON 文件。

### 类型定义

```typescript
type Theme = 'light' | 'dark' | 'system' | 'sync-terminal';
type LayoutMode = 'columns' | 'tree';
type SettingsDisplayMode = 'tab' | 'draggable-modal';
type Locale = 'en' | 'zh';
```

### 状态

```typescript
interface SettingsState {
  // 外观设置
  theme: Theme;
  layoutMode: LayoutMode;
  settingsDisplayMode: SettingsDisplayMode;
  language: Locale;

  // 终端设置
  terminalTheme: string;
  terminalFontFamily: string;
  terminalFontSize: number;
  terminalCursorStyle: 'block' | 'underline' | 'bar';
  terminalCursorBlink: boolean;
  terminalScrollback: number;

  // 编辑器设置
  editorTabSize: number;
  editorWordWrap: 'off' | 'on' | 'wordWrapColumn' | 'bounded';
  editorMinimap: boolean;
  editorLineNumbers: 'on' | 'off' | 'relative';
  editorBracketPairColorization: boolean;

  // AI 设置
  aiProvider: AIProvider;
  customPrompts: PromptPreset[];
  reasoningEffort: ReasoningEffort;

  // Agent 设置
  selectedAgentId: BuiltinAgentId | string;
  customAgents: CustomAgent[];

  // MCP 设置
  mcpServers: McpServer[];

  // Shell 设置
  shellConfigs: ShellConfig[];
  defaultShell: string | null;

  // 代理设置
  proxySettings: ProxySettings;
}
```

### Actions

```typescript
// 外观
setTheme: (theme: Theme) => void;
setLayoutMode: (mode: LayoutMode) => void;
setSettingsDisplayMode: (mode: SettingsDisplayMode) => void;
setLanguage: (language: Locale) => void;

// 终端
setTerminalTheme: (theme: string) => void;
setTerminalFontFamily: (fontFamily: string) => void;
setTerminalFontSize: (fontSize: number) => void;
setTerminalCursorStyle: (style: 'block' | 'underline' | 'bar') => void;
setTerminalCursorBlink: (blink: boolean) => void;
setTerminalScrollback: (lines: number) => void;

// 编辑器
setEditorTabSize: (size: number) => void;
setEditorWordWrap: (wrap: 'off' | 'on' | 'wordWrapColumn' | 'bounded') => void;
setEditorMinimap: (enabled: boolean) => void;
setEditorLineNumbers: (mode: 'on' | 'off' | 'relative') => void;

// AI
setAIProvider: (provider: AIProvider) => void;
setCustomPrompts: (prompts: PromptPreset[]) => void;
setReasoningEffort: (effort: ReasoningEffort) => void;

// Agent
setSelectedAgentId: (id: string) => void;
addCustomAgent: (agent: CustomAgent) => void;
updateCustomAgent: (id: string, updates: Partial<CustomAgent>) => void;
removeCustomAgent: (id: string) => void;

// MCP
setMcpServers: (servers: McpServer[]) => void;
addMcpServer: (server: McpServer) => void;
updateMcpServer: (name: string, updates: Partial<McpServer>) => void;
removeMcpServer: (name: string) => void;

// Shell
setShellConfigs: (configs: ShellConfig[]) => void;
setDefaultShell: (shell: string | null) => void;

// 代理
setProxySettings: (settings: ProxySettings) => void;
```

### 使用示例

```typescript
import { useSettingsStore } from '@/stores/settings';

// 读取设置
const theme = useSettingsStore((state) => state.theme);
const language = useSettingsStore((state) => state.language);

// 修改设置
const setTheme = useSettingsStore((state) => state.setTheme);
setTheme('dark');

// 订阅变更
useSettingsStore.subscribe(
  (state) => state.theme,
  (theme) => console.log('Theme changed:', theme)
);
```

---

## Agent Sessions Store

文件：`src/renderer/stores/agentSessions.ts` (~400 行)

管理 Agent 会话，使用 LocalStorage 持久化。

### 类型定义

```typescript
interface Session {
  id: string;
  name: string;
  agentCommand: string;
  repoPath: string;
  cwd: string;
  createdAt: number;
  lastActivityAt: number;
}

type OutputState = 'idle' | 'outputting' | 'unread';

interface SessionRuntimeState {
  outputState: OutputState;
  lastActivityAt: number;
  wasActiveWhenOutputting: boolean;
}

interface AggregatedOutputState {
  total: number;
  outputting: number;
  unread: number;
}
```

### 状态

```typescript
interface AgentSessionsState {
  sessions: Session[];
  activeIds: Record<string, string | null>;  // key = cwd
  groupStates: WorktreeGroupStates;
  runtimeStates: Record<string, SessionRuntimeState>;
}
```

### Actions

```typescript
// 会话管理
addSession: (session: Session) => void;
removeSession: (id: string) => void;
updateSession: (id: string, updates: Partial<Session>) => void;
setActiveId: (cwd: string, sessionId: string | null) => void;
reorderSessions: (repoPath: string, cwd: string, fromIndex: number, toIndex: number) => void;

// 查询
getSessions: (repoPath: string, cwd: string) => Session[];
getActiveSessionId: (repoPath: string, cwd: string) => string | null;

// Group 状态
getGroupState: (cwd: string) => AgentGroupState;
setGroupState: (cwd: string, state: AgentGroupState) => void;
updateGroupState: (cwd: string, updater: (state: AgentGroupState) => AgentGroupState) => void;
removeGroupState: (cwd: string) => void;

// 输出状态
setOutputState: (sessionId: string, outputState: OutputState, isActive?: boolean) => void;
markAsRead: (sessionId: string) => void;
markSessionActive: (sessionId: string) => void;
getOutputState: (sessionId: string) => OutputState;
getRuntimeState: (sessionId: string) => SessionRuntimeState | undefined;
clearRuntimeState: (sessionId: string) => void;

// 聚合查询
getAggregatedByWorktree: (cwd: string) => AggregatedOutputState;
getAggregatedByRepo: (repoPath: string) => AggregatedOutputState;
getAggregatedGlobal: () => AggregatedOutputState;
```

---

## Editor Store

文件：`src/renderer/stores/editor.ts` (~170 行)

管理编辑器标签页和状态。

### 类型定义

```typescript
interface EditorTab {
  path: string;
  title: string;
  content: string;
  isDirty: boolean;
  encoding?: string;
  viewState?: unknown;  // Monaco ICodeEditorViewState
}

interface PendingCursor {
  path: string;
  line: number;
  column?: number;
  matchLength?: number;
  previewMode?: 'off' | 'split' | 'fullscreen';
}

interface WorktreeEditorState {
  tabs: EditorTab[];
  activeTabPath: string | null;
}
```

### 状态

```typescript
interface EditorState {
  tabs: EditorTab[];
  activeTabPath: string | null;
  pendingCursor: PendingCursor | null;
  currentCursorLine: number | null;
  worktreeStates: Record<string, WorktreeEditorState>;
  currentWorktreePath: string | null;
}
```

### Actions

```typescript
// 文件操作
openFile: (file: Omit<EditorTab, 'title' | 'viewState'> & { title?: string }) => void;
closeFile: (path: string) => void;
closeOtherFiles: (keepPath: string) => void;
closeFilesToLeft: (path: string) => void;
closeFilesToRight: (path: string) => void;
closeAllFiles: () => void;

// 激活管理
setActiveFile: (path: string | null) => void;

// 内容更新
updateFileContent: (path: string, content: string, isDirty?: boolean) => void;
markFileSaved: (path: string) => void;
setTabViewState: (path: string, viewState: unknown) => void;

// 标签页操作
reorderTabs: (fromIndex: number, toIndex: number) => void;

// 光标
setPendingCursor: (cursor: PendingCursor | null) => void;
setCurrentCursorLine: (line: number | null) => void;

// Worktree 切换
switchWorktree: (worktreePath: string | null) => void;
clearAllWorktreeStates: () => void;
clearWorktreeState: (worktreePath: string) => void;
```

---

## Terminal Store

文件：`src/renderer/stores/terminal.ts` (~60 行)

管理终端实例。

### 状态

```typescript
interface TerminalState {
  terminals: TerminalInfo[];
  activeTerminalId: string | null;
}

interface TerminalInfo {
  id: string;
  cwd: string;
  shell: string;
}
```

### Actions

```typescript
addTerminal: (terminal: TerminalInfo) => void;
removeTerminal: (id: string) => void;
setActiveTerminal: (id: string | null) => void;
getTerminal: (id: string) => TerminalInfo | undefined;
```

---

## Worktree Store

文件：`src/renderer/stores/worktree.ts` (~30 行)

管理当前 Worktree 信息。

### 状态

```typescript
interface WorktreeState {
  currentWorktree: Worktree | null;
  worktrees: Worktree[];
}
```

### Actions

```typescript
setCurrentWorktree: (worktree: Worktree | null) => void;
setWorktrees: (worktrees: Worktree[]) => void;
```

---

## Worktree Activity Store

文件：`src/renderer/stores/worktreeActivity.ts` (~180 行)

管理 Worktree 文件活动监控。

### 状态

```typescript
interface WorktreeActivityState {
  activities: Record<string, WorktreeActivity>;  // key = worktreePath
  isWatching: boolean;
}

interface WorktreeActivity {
  path: string;
  lastChange: number;
  changedFiles: string[];
  hasUncommittedChanges: boolean;
}
```

### Actions

```typescript
startWatching: (worktreePath: string) => void;
stopWatching: (worktreePath: string) => void;
recordActivity: (worktreePath: string, files: string[]) => void;
clearActivity: (worktreePath: string) => void;
getActivity: (worktreePath: string) => WorktreeActivity | undefined;
```

---

## Repository Store

文件：`src/renderer/stores/repository.ts` (~30 行)

管理当前仓库信息。

### 状态

```typescript
interface RepositoryState {
  currentPath: string | null;
  currentBranch: string | null;
}
```

### Actions

```typescript
setCurrentPath: (path: string | null) => void;
setCurrentBranch: (branch: string | null) => void;
```

---

## Navigation Store

文件：`src/renderer/stores/navigation.ts` (~25 行)

管理导航状态。

### 状态

```typescript
type Panel = 'agent' | 'files' | 'terminal' | 'source-control';

interface NavigationState {
  currentPanel: Panel;
  sidebarCollapsed: boolean;
}
```

### Actions

```typescript
setCurrentPanel: (panel: Panel) => void;
toggleSidebar: () => void;
setSidebarCollapsed: (collapsed: boolean) => void;
```

---

## Source Control Store

文件：`src/renderer/stores/sourceControl.ts` (~40 行)

管理版本控制面板状态。

### 状态

```typescript
interface SourceControlState {
  stagedFiles: FileChange[];
  unstagedFiles: FileChange[];
  untrackedFiles: string[];
  isLoading: boolean;
}
```

### Actions

```typescript
setStatus: (status: GitStatus) => void;
setLoading: (loading: boolean) => void;
refresh: () => Promise<void>;
```

---

## Code Review Continue Store

文件：`src/renderer/stores/codeReviewContinue.ts` (~160 行)

管理 AI 代码审查状态。

### 状态

```typescript
interface CodeReviewContinueState {
  isReviewing: boolean;
  progress: number;
  currentFile: string | null;
  comments: ReviewComment[];
  error: string | null;
}

interface ReviewComment {
  file: string;
  line: number;
  content: string;
  severity: 'info' | 'warning' | 'error';
}
```

### Actions

```typescript
startReview: (repoPath: string, options: ReviewOptions) => void;
stopReview: () => void;
setProgress: (progress: number) => void;
addComment: (comment: ReviewComment) => void;
clearComments: () => void;
setError: (error: string | null) => void;
```

---

## Clone Tasks Store

文件：`src/renderer/stores/cloneTasks.ts` (~90 行)

管理仓库克隆任务。

### 状态

```typescript
interface CloneTasksState {
  tasks: CloneTask[];
}

interface CloneTask {
  id: string;
  url: string;
  targetPath: string;
  status: 'pending' | 'cloning' | 'completed' | 'failed';
  progress: number;
  error?: string;
}
```

### Actions

```typescript
addTask: (task: CloneTask) => void;
updateTask: (id: string, updates: Partial<CloneTask>) => void;
removeTask: (id: string) => void;
getTask: (id: string) => CloneTask | undefined;
```

---

## Terminal Write Store

文件：`src/renderer/stores/terminalWrite.ts` (~50 行)

管理终端写入队列。

### 状态

```typescript
interface TerminalWriteState {
  queue: TerminalWriteItem[];
}

interface TerminalWriteItem {
  terminalId: string;
  data: string;
  timestamp: number;
}
```

### Actions

```typescript
enqueue: (item: TerminalWriteItem) => void;
dequeue: () => TerminalWriteItem | undefined;
clear: (terminalId: string) => void;
```

---

## Unsaved Prompt Store

文件：`src/renderer/stores/unsavedPrompt.ts` (~25 行)

管理未保存文件提示。

### 状态

```typescript
interface UnsavedPromptState {
  pendingAction: (() => void) | null;
  unsavedFiles: string[];
}
```

### Actions

```typescript
setPendingAction: (action: (() => void) | null) => void;
setUnsavedFiles: (files: string[]) => void;
confirmAction: () => void;
cancelAction: () => void;
```

---

## Init Script Store

文件：`src/renderer/stores/initScript.ts` (~20 行)

管理初始化脚本状态。

### 状态

```typescript
interface InitScriptState {
  initialized: boolean;
  error: string | null;
}
```

### Actions

```typescript
setInitialized: (initialized: boolean) => void;
setError: (error: string | null) => void;
```

---

## Agent Status Store

文件：`src/renderer/stores/agentStatus.ts` (~90 行)

管理 Agent 运行状态。

### 状态

```typescript
interface AgentStatusState {
  statuses: Record<string, AgentStatus>;
}

interface AgentStatus {
  id: string;
  running: boolean;
  progress?: number;
  message?: string;
  startedAt?: number;
}
```

### Actions

```typescript
setStatus: (id: string, status: AgentStatus) => void;
removeStatus: (id: string) => void;
getStatus: (id: string) => AgentStatus | undefined;
isRunning: (id: string) => boolean;
```

---

## 设计模式

### 1. 领域隔离

每个功能模块使用独立的 Store，避免状态耦合：

```typescript
// ✅ Good: 独立 Store
const theme = useSettingsStore((state) => state.theme);
const tabs = useEditorStore((state) => state.tabs);

// ❌ Bad: 混合状态
const { theme, tabs } = useCombinedStore();
```

### 2. Worktree 隔离

编辑器状态按 Worktree 隔离，切换时自动保存/恢复：

```typescript
// 切换 Worktree 时
useEditorStore.getState().switchWorktree(newWorktreePath);
// 自动保存当前状态到 worktreeStates[currentPath]
// 自动加载 worktreeStates[newPath] 到当前状态
```

### 3. 选择性订阅

使用选择器避免不必要的重渲染：

```typescript
// ✅ Good: 只订阅需要的状态
const theme = useSettingsStore((state) => state.theme);

// ❌ Bad: 订阅整个 Store
const settings = useSettingsStore();
```

### 4. 订阅中间件

使用 `subscribeWithSelector` 监听特定状态变化：

```typescript
import { subscribeWithSelector } from 'zustand/middleware';

const useStore = create(
  subscribeWithSelector<State>((set) => ({
    // ...
  }))
);

// 订阅特定字段
useStore.subscribe(
  (state) => state.theme,
  (theme, prevTheme) => {
    console.log('Theme changed from', prevTheme, 'to', theme);
  }
);
```

---

## 相关文档

- [类型定义](./type-definitions)
- [渲染进程架构](../architecture/renderer-process-architecture)

---

*本文档列出灵枢所有 Zustand Store 的 API 参考。*
