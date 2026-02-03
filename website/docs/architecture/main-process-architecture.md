---
title: "主进程架构"
sidebar_label: "主进程架构"
---

# 主进程架构

> Main Process 详细架构 | 最后更新：2026-02-01

---

## 概述

主进程（Main Process）是灵枢的后端核心，运行在 Node.js 环境中，负责系统级操作、进程管理和文件 I/O。

---

## 启动流程

```
app.whenReady()
  └── init()
      ├── checkGitEnvironment()       // Git 环境检查
      ├── registerIpcHandlers()       // 注册所有 IPC 处理器
      ├── initI18n()                  // 国际化初始化
      └── createMainWindow()          // 创建主窗口
```

### 生命周期管理

- `will-quit`：异步 `cleanupAllResources()` 优雅清理
- `SIGINT/SIGTERM`：同步 `cleanupAllResourcesSync()` 立即终止

---

## 服务层架构

主进程的业务逻辑集中在 `src/main/services/`，按功能领域划分：

```
src/main/services/
├── git/                    # Git 版本控制
│   ├── GitService.ts       # 核心 Git 操作
│   ├── WorktreeService.ts  # Worktree 生命周期管理
│   ├── checkGit.ts         # Git 环境检查
│   └── encoding.ts         # 文件编码检测
│
├── claude/                 # Claude 深度集成
│   ├── ClaudeIdeBridge.ts  # WebSocket IDE 桥接
│   ├── ClaudeHookManager.ts # Hook 注入系统
│   ├── ClaudeProviderManager.ts # API 提供商配置
│   ├── McpManager.ts       # MCP 服务器管理
│   ├── PluginsManager.ts   # 插件管理
│   ├── PromptsManager.ts   # Prompt 管理
│   └── mcpTools.ts         # MCP 工具定义
│
├── terminal/               # 终端管理
│   ├── PtyManager.ts       # PTY 生命周期管理
│   └── ShellDetector.ts    # Shell 环境检测
│
├── ai/                     # AI 增强能力
│   ├── providers.ts        # AI 提供商管理
│   ├── commit-message.ts   # AI 生成提交信息
│   ├── branch-name.ts      # AI 生成分支名称
│   └── code-review.ts      # 流式代码审查
│
├── files/                  # 文件系统
│   ├── FileWatcher.ts      # 多路目录监控
│   └── LocalFileAccess.ts  # 本地文件读写
│
├── agent/                  # Agent 管理
│   └── AgentRegistry.ts    # Agent 类型注册表
│
├── search/                 # 搜索服务
│   └── SearchService.ts    # ripgrep 全文搜索
│
├── cli/                    # CLI 工具
│   ├── CliDetector.ts      # CLI 工具检测
│   └── CliInstaller.ts     # CLI 工具安装
│
├── hapi/                   # 远程共享
│   ├── HapiServerManager.ts    # Hapi 服务器
│   └── CloudflaredManager.ts   # Cloudflare 隧道
│
├── updater/                # 自动更新
│   └── AutoUpdater.ts
│
├── proxy/                  # 代理配置
│   └── ProxyConfig.ts
│
├── app/                    # 应用服务
│   ├── AppDetector.ts      # 系统应用检测
│   └── constants.ts        # 常量定义
│
├── i18n.ts                 # 国际化服务
└── MenuBuilder.ts          # 菜单构建
```

---

## 核心服务详解

### Git 服务

**GitService** 封装 `simple-git`，提供安全的 Git 操作 API：

- `authorizedWorkdirs` 白名单安全机制
- 支持 status / commit / push / pull / diff / log / stash 等操作
- AI 增强：生成提交信息、流式代码审查

**WorktreeService** 管理 Git Worktree 完整生命周期：

- Create / Remove / List / Activate
- 合并冲突检测和处理
- 工作区物理隔离保证

### Claude 深度集成

**ClaudeIdeBridge** 通过 WebSocket 建立 IDE 桥接：

- 实时同步编辑器选区和光标位置
- 工作区目录感知（`workspaceFolders`）
- 支持 Claude Code 的 IDE 协议

**ClaudeHookManager** 管理 Hook 注入：

- 读写 `~/.claude/hooks/` 配置
- 支持自定义 Hook 规则

**McpManager** 管理 MCP 服务器配置：

- 读写 `~/.claude.json`
- 支持添加/移除/配置 MCP 服务器

### 终端服务

**PtyManager** 统一管理虚拟终端实例：

```
数据流：Renderer ↔ IPC ↔ node-pty ↔ Shell/Agent CLI
```

- 多终端实例并行管理
- 优雅关闭：等待 PTY 进程完全终止

### AI 服务

**commit-message.ts** - AI 生成提交信息：

- 分析 Git diff
- 生成符合 Conventional Commits 规范的信息

**code-review.ts** - 流式代码审查：

- 基于 Git diff 分析
- 实时流式输出审查结果

### 文件服务

**FileWatcher** 多路目录监控：

- 使用 chokidar 监控文件变更
- 遵循 .gitignore 规则
- 自动触发文件树刷新

**LocalFileAccess** 本地文件读写：

- 文件编码检测（jschardet）
- 编码转换（iconv-lite）

---

## 入口文件

主进程入口：`src/main/index.ts`

主要职责：
1. 初始化 Electron 应用
2. 注册所有 IPC 处理器
3. 创建和管理主窗口
4. 处理应用生命周期事件

---

## 相关文档

- [系统架构](./system-architecture)
- [IPC通信设计](./ipc-communication-design)

---

*本文档介绍灵枢主进程的详细架构。*
