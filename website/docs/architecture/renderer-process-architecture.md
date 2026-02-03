---
title: "渲染进程架构"
sidebar_label: "渲染进程架构"
---

# 渲染进程架构

> Renderer Process 详细架构 | 最后更新：2026-02-01

---

## 概述

渲染进程（Renderer Process）是灵枢的前端核心，运行在 Chromium 浏览器环境中，负责 UI 渲染、状态管理和用户交互。

---

## 布局系统

```
App.tsx
├── tree 模式          # 仓库 + 工作区合并侧边栏
└── columns 模式       # 仓库和工作区独立侧边栏

MainContent.tsx（核心调度器）
├── AgentPanel         # AI Agent 对话面板
├── FilePanel          # Monaco 代码编辑面板
├── TerminalPanel      # 集成终端面板
└── SourceControlPanel # 版本控制面板
```

### 状态保留策略

面板切换时保持挂载（CSS `invisible`），保留终端会话和编辑器状态，避免重新初始化。

---

## 组件架构

```
src/renderer/components/
├── ui/                 # 基础 UI 组件库（40+ 个）
│   │                   # 基于 @base-ui/react (coss ui)
│   ├── dialog.tsx      # 模态对话框
│   ├── menu.tsx        # 下拉菜单
│   ├── popover.tsx     # 浮动卡片
│   ├── tabs.tsx        # 标签页
│   ├── combobox.tsx    # 可搜索选择
│   ├── accordion.tsx   # 折叠面板
│   ├── code-block.tsx  # 代码块
│   └── ...             # 更多组件
│
├── chat/               # Agent 聊天面板（7 个）
│   ├── AgentPanel.tsx  # Agent 面板容器
│   ├── AgentTerminal.tsx # Agent 输出终端
│   ├── AgentGroup.tsx  # Agent 分组显示
│   ├── SessionBar.tsx  # 会话栏
│   └── StatusLine.tsx  # 状态行
│
├── files/              # 文件编辑面板
│   ├── FilePanel.tsx   # 文件面板容器
│   └── EditorArea.tsx  # Monaco 编辑器封装
│
├── terminal/           # 终端面板
│   ├── TerminalPanel.tsx
│   └── ShellTerminal.tsx
│
├── worktree/           # Worktree 管理
│   ├── WorktreeList.tsx
│   ├── WorktreeCard.tsx
│   ├── CreateWorktreeDialog.tsx
│   ├── MergeWorktreeDialog.tsx
│   └── MergeEditor.tsx # 三向合并编辑器
│
├── layout/             # 布局组件
│   ├── MainContent.tsx # 核心内容调度
│   ├── TreeSidebar.tsx # 树形侧边栏
│   ├── RepositorySidebar.tsx
│   ├── WindowTitleBar.tsx
│   └── ActionPanel.tsx
│
├── settings/           # 设置页面（17 个）
│   ├── SettingsDialog.tsx
│   ├── GeneralSettings.tsx
│   ├── AppearanceSettings.tsx
│   ├── AISettings.tsx
│   ├── EditorSettings.tsx
│   ├── AgentSettings.tsx
│   ├── claude-provider/ # Claude 配置提供商
│   ├── mcp/            # MCP 配置
│   ├── prompts/        # Prompt 编辑
│   └── plugins/        # 插件管理
│
├── git/                # Git 面板
├── source-control/     # 版本控制面板
├── search/             # 搜索功能
├── group/              # 仓库分组管理
└── repository/         # 仓库设置
```

---

## 状态管理 (Zustand)

15 个 Zustand Store，按功能领域隔离：

| Store | 职责 | 关键状态 |
|-------|------|---------|
| `settings` | 全局设置 | 主题、快捷键、AI 配置、编辑器配置 |
| `agentSessions` | Agent 会话 | 会话列表、消息历史、活跃会话 |
| `agentStatus` | Agent 状态 | 运行状态、进度信息 |
| `editor` | 编辑器状态 | 标签页列表、光标位置、编辑器配置 |
| `terminal` | 终端会话 | 终端实例列表、活跃终端 |
| `worktree` | Worktree 信息 | 当前 Worktree、列表 |
| `worktreeActivity` | Worktree 活动 | 文件变更监控 |
| `repository` | 仓库信息 | 当前仓库路径、分支信息 |
| `navigation` | 导航状态 | 当前面板、侧边栏状态 |
| `sourceControl` | 版本控制 | 变更文件列表、暂存区 |
| `codeReviewContinue` | 代码审查 | 审查上下文、进度 |
| `cloneTasks` | 克隆任务 | 克隆进度、任务状态 |
| `terminalWrite` | 终端写入 | 数据写入队列 |
| `unsavedPrompt` | 未保存提示 | 未保存文件警告 |
| `initScript` | 初始化脚本 | 初始化状态 |

### 核心设计模式

- **领域隔离**：每个功能模块独立 Store，避免状态耦合
- **Worktree 隔离**：`WorktreeEditorState` 按工作区保存/恢复编辑器状态
- **Context 切换**：`switchWorktree()` 自动保存当前状态 + 加载目标状态

---

## 自定义 Hooks

19 个核心 Hooks，封装复杂业务逻辑：

| Hook | 职责 |
|------|------|
| `useXterm` | xterm.js 集成（WebGL 渲染、链接识别、快捷键） |
| `useFileTree` | 文件树展开/选择/搜索逻辑 |
| `useWorktree` | Worktree 生命周期操作 |
| `useGit` | Git 操作封装 |
| `useSourceControl` | 版本控制面板操作 |
| `useEditor` | 编辑器操作封装 |
| `useTerminal` | 终端操作封装 |
| `useCodeReview` | AI 代码审查流程 |
| `useResizable` | 面板缩放逻辑 |
| `useDraggable` | 拖拽功能 |
| `useDebouncedSave` | 防抖自动保存 |
| `useFileWatcher` | 文件变更监听 |
| `useGitHistory` | 提交历史查询 |
| `useWindowFocus` | 窗口焦点事件 |
| `useKeybindingInterceptor` | 快捷键拦截 |
| `useTerminalScrollToBottom` | 终端自动滚动 |
| `useOutputState` | 输出面板状态 |
| `useAppDetector` | 系统应用检测 |
| `use-mobile` | 移动设备检测 |

---

## Monaco Editor 集成

### 特性

- **Worker 配置**：本地 Worker 文件，适配 Electron 环境（避免 CSP 问题）
- **语法增强**：Shiki 支持 Vue/Svelte/Astro 等语言高亮
- **主题同步**：从终端 Ghostty 主题生成 Monaco 主题
- **行间评论**：自定义 `IContentWidget` 支持行内注释

### Worker 配置示例

```typescript
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'typescript' || label === 'javascript') return new tsWorker();
    return new editorWorker();
  },
};
```

---

## xterm.js 终端

### 特性

- **渲染引擎**：WebGL 优先，DOM 降级
- **性能优化**：`requestAnimationFrame` 缓冲合并
- **链接识别**：识别 `file.ts:10:5` 格式，支持点击跳转
- **快捷键**：macOS 风格快捷键优化

---

## 相关文档

- [系统架构](./system-architecture)
- [IPC通信设计](./ipc-communication-design)

---

*本文档介绍灵枢渲染进程的详细架构。*
