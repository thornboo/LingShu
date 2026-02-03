---
title: "State Management"
sidebar_label: "State Management"
---

# State Management

> Zustand Store API Reference | Last Updated: 2026-02-01

---

## Overview

LingShu uses **Zustand** as its state management library, with **15 Stores** isolated by functional domain. Store files are located in `src/renderer/stores/`.

---

## Store List

| Store | File | Description | Persistence |
|-------|------|-------------|-------------|
| `useSettingsStore` | `settings.ts` | Global settings | ✅ Electron IPC |
| `useAgentSessionsStore` | `agentSessions.ts` | Agent sessions | ✅ LocalStorage |
| `useAgentStatusStore` | `agentStatus.ts` | Agent status | ❌ |
| `useEditorStore` | `editor.ts` | Editor state | ❌ |
| `useTerminalStore` | `terminal.ts` | Terminal sessions | ❌ |
| `useWorktreeStore` | `worktree.ts` | Worktree info | ❌ |
| `useWorktreeActivityStore` | `worktreeActivity.ts` | Worktree activity | ❌ |
| `useRepositoryStore` | `repository.ts` | Repository info | ❌ |
| `useNavigationStore` | `navigation.ts` | Navigation state | ❌ |
| `useSourceControlStore` | `sourceControl.ts` | Source control | ❌ |
| `useCodeReviewContinueStore` | `codeReviewContinue.ts` | Code review | ❌ |
| `useCloneTasksStore` | `cloneTasks.ts` | Clone tasks | ❌ |
| `useTerminalWriteStore` | `terminalWrite.ts` | Terminal write | ❌ |
| `useUnsavedPromptStore` | `unsavedPrompt.ts` | Unsaved prompt | ❌ |
| `useInitScriptStore` | `initScript.ts` | Init script | ❌ |

---

## Settings Store

File: `src/renderer/stores/settings.ts` (~1200 lines)

Global settings management, persisted to a JSON file via Electron IPC.

### Type Definitions

```typescript
type Theme = 'light' | 'dark' | 'system' | 'sync-terminal';
type LayoutMode = 'columns' | 'tree';
type SettingsDisplayMode = 'tab' | 'draggable-modal';
type Locale = 'en' | 'zh';
```

### State

```typescript
interface SettingsState {
  // Appearance settings
  theme: Theme;
  layoutMode: LayoutMode;
  settingsDisplayMode: SettingsDisplayMode;
  language: Locale;

  // Terminal settings
  terminalTheme: string;
  terminalFontFamily: string;
  terminalFontSize: number;
  terminalCursorStyle: 'block' | 'underline' | 'bar';
  terminalCursorBlink: boolean;
  terminalScrollback: number;

  // Editor settings
  editorTabSize: number;
  editorWordWrap: 'off' | 'on' | 'wordWrapColumn' | 'bounded';
  editorMinimap: boolean;
  editorLineNumbers: 'on' | 'off' | 'relative';
  editorBracketPairColorization: boolean;

  // AI settings
  aiProvider: AIProvider;
  customPrompts: PromptPreset[];
  reasoningEffort: ReasoningEffort;

  // Agent settings
  selectedAgentId: BuiltinAgentId | string;
  customAgents: CustomAgent[];

  // MCP settings
  mcpServers: McpServer[];

  // Shell settings
  shellConfigs: ShellConfig[];
  defaultShell: string | null;

  // Proxy settings
  proxySettings: ProxySettings;
}
```

### Actions

```typescript
// Appearance
setTheme: (theme: Theme) => void;
setLayoutMode: (mode: LayoutMode) => void;
setSettingsDisplayMode: (mode: SettingsDisplayMode) => void;
setLanguage: (language: Locale) => void;

// Terminal
setTerminalTheme: (theme: string) => void;
setTerminalFontFamily: (fontFamily: string) => void;
setTerminalFontSize: (fontSize: number) => void;
setTerminalCursorStyle: (style: 'block' | 'underline' | 'bar') => void;
setTerminalCursorBlink: (blink: boolean) => void;
setTerminalScrollback: (lines: number) => void;

// Editor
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

// Proxy
setProxySettings: (settings: ProxySettings) => void;
```

### Usage Examples

```typescript
import { useSettingsStore } from '@/stores/settings';

// Read settings
const theme = useSettingsStore((state) => state.theme);
const language = useSettingsStore((state) => state.language);

// Update settings
const setTheme = useSettingsStore((state) => state.setTheme);
setTheme('dark');

// Subscribe to changes
useSettingsStore.subscribe(
  (state) => state.theme,
  (theme) => console.log('Theme changed:', theme)
);
```

---

## Agent Sessions Store

File: `src/renderer/stores/agentSessions.ts` (~400 lines)

Manages Agent sessions, persisted via LocalStorage.

### Type Definitions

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

### State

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
// Session management
addSession: (session: Session) => void;
removeSession: (id: string) => void;
updateSession: (id: string, updates: Partial<Session>) => void;
setActiveId: (cwd: string, sessionId: string | null) => void;
reorderSessions: (repoPath: string, cwd: string, fromIndex: number, toIndex: number) => void;

// Queries
getSessions: (repoPath: string, cwd: string) => Session[];
getActiveSessionId: (repoPath: string, cwd: string) => string | null;

// Group state
getGroupState: (cwd: string) => AgentGroupState;
setGroupState: (cwd: string, state: AgentGroupState) => void;
updateGroupState: (cwd: string, updater: (state: AgentGroupState) => AgentGroupState) => void;
removeGroupState: (cwd: string) => void;

// Output state
setOutputState: (sessionId: string, outputState: OutputState, isActive?: boolean) => void;
markAsRead: (sessionId: string) => void;
markSessionActive: (sessionId: string) => void;
getOutputState: (sessionId: string) => OutputState;
getRuntimeState: (sessionId: string) => SessionRuntimeState | undefined;
clearRuntimeState: (sessionId: string) => void;

// Aggregated queries
getAggregatedByWorktree: (cwd: string) => AggregatedOutputState;
getAggregatedByRepo: (repoPath: string) => AggregatedOutputState;
getAggregatedGlobal: () => AggregatedOutputState;
```

---

## Editor Store

File: `src/renderer/stores/editor.ts` (~170 lines)

Manages editor tabs and state.

### Type Definitions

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

### State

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
// File operations
openFile: (file: Omit<EditorTab, 'title' | 'viewState'> & { title?: string }) => void;
closeFile: (path: string) => void;
closeOtherFiles: (keepPath: string) => void;
closeFilesToLeft: (path: string) => void;
closeFilesToRight: (path: string) => void;
closeAllFiles: () => void;

// Active management
setActiveFile: (path: string | null) => void;

// Content updates
updateFileContent: (path: string, content: string, isDirty?: boolean) => void;
markFileSaved: (path: string) => void;
setTabViewState: (path: string, viewState: unknown) => void;

// Tab operations
reorderTabs: (fromIndex: number, toIndex: number) => void;

// Cursor
setPendingCursor: (cursor: PendingCursor | null) => void;
setCurrentCursorLine: (line: number | null) => void;

// Worktree switching
switchWorktree: (worktreePath: string | null) => void;
clearAllWorktreeStates: () => void;
clearWorktreeState: (worktreePath: string) => void;
```

---

## Terminal Store

File: `src/renderer/stores/terminal.ts` (~60 lines)

Manages terminal instances.

### State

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

File: `src/renderer/stores/worktree.ts` (~30 lines)

Manages current Worktree information.

### State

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

File: `src/renderer/stores/worktreeActivity.ts` (~180 lines)

Manages Worktree file activity monitoring.

### State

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

File: `src/renderer/stores/repository.ts` (~30 lines)

Manages current repository information.

### State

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

File: `src/renderer/stores/navigation.ts` (~25 lines)

Manages navigation state.

### State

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

File: `src/renderer/stores/sourceControl.ts` (~40 lines)

Manages source control panel state.

### State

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

File: `src/renderer/stores/codeReviewContinue.ts` (~160 lines)

Manages AI code review state.

### State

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

File: `src/renderer/stores/cloneTasks.ts` (~90 lines)

Manages repository clone tasks.

### State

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

File: `src/renderer/stores/terminalWrite.ts` (~50 lines)

Manages terminal write queue.

### State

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

File: `src/renderer/stores/unsavedPrompt.ts` (~25 lines)

Manages unsaved file prompts.

### State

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

File: `src/renderer/stores/initScript.ts` (~20 lines)

Manages initialization script state.

### State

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

File: `src/renderer/stores/agentStatus.ts` (~90 lines)

Manages Agent runtime status.

### State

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

## Design Patterns

### 1. Domain Isolation

Each functional module uses an independent Store to avoid state coupling:

```typescript
// ✅ Good: Independent Stores
const theme = useSettingsStore((state) => state.theme);
const tabs = useEditorStore((state) => state.tabs);

// ❌ Bad: Mixed state
const { theme, tabs } = useCombinedStore();
```

### 2. Worktree Isolation

Editor state is isolated per Worktree, automatically saved/restored on switch:

```typescript
// When switching Worktree
useEditorStore.getState().switchWorktree(newWorktreePath);
// Automatically saves current state to worktreeStates[currentPath]
// Automatically loads worktreeStates[newPath] into current state
```

### 3. Selective Subscription

Use selectors to avoid unnecessary re-renders:

```typescript
// ✅ Good: Subscribe only to needed state
const theme = useSettingsStore((state) => state.theme);

// ❌ Bad: Subscribe to entire Store
const settings = useSettingsStore();
```

### 4. Subscription Middleware

Use `subscribeWithSelector` to listen for specific state changes:

```typescript
import { subscribeWithSelector } from 'zustand/middleware';

const useStore = create(
  subscribeWithSelector<State>((set) => ({
    // ...
  }))
);

// Subscribe to specific fields
useStore.subscribe(
  (state) => state.theme,
  (theme, prevTheme) => {
    console.log('Theme changed from', prevTheme, 'to', theme);
  }
);
```

---

## Related Documents

- [Type Definitions](./type-definitions)
- [Renderer Process Architecture](../architecture/renderer-process-architecture)

---

*This document lists the API reference for all Zustand Stores in LingShu.*
