---
title: "系统架构"
sidebar_label: "系统架构"
---

# 系统架构

> 灵枢系统架构总览 | 最后更新：2026-02-01

---

## 架构总览

灵枢是一个基于 Electron 的多 Agent 协作编排桌面应用，核心理念是 **"Git Worktree 隔离 + 多 Agent 并行"**。通过 Git Worktree 技术，让每个功能分支拥有独立的物理目录、编辑器状态、终端会话和 AI Agent 上下文。

### 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| 框架 | Electron | 39.2.7 |
| 前端 | React + TypeScript | 19.1.4 / 5.9.3 |
| 样式 | Tailwind CSS | 4.1.18 |
| 状态管理 | Zustand | 5.0.9 |
| 编辑器 | Monaco Editor | 0.55.1 |
| 终端 | xterm.js + node-pty | 6.1.0 / 1.1.0 |
| Git | simple-git | 3.30.0 |
| 搜索 | @vscode/ripgrep | 1.17.0 |
| 动画 | Framer Motion | 12.23.26 |
| 构建 | electron-vite | 5.0.0 |

---

## 架构图

```
┌─────────────────────────────────────────────────────────────────────┐
│                          Electron Shell                             │
│                                                                     │
│  ┌─────────────────────────┐    IPC     ┌────────────────────────┐  │
│  │     Renderer Process    │ ◀════════▶ │     Main Process       │  │
│  │                         │  (Preload) │                        │  │
│  │  ┌───────────────────┐  │            │  ┌──────────────────┐  │  │
│  │  │   React App       │  │            │  │   IPC Handlers   │  │  │
│  │  │                   │  │            │  │   (18 modules)   │  │  │
│  │  │  ┌─────────────┐  │  │            │  └────────┬─────────┘  │  │
│  │  │  │ Components  │  │  │            │           │            │  │
│  │  │  │ (100+)      │  │  │            │  ┌────────▼─────────┐  │  │
│  │  │  ├─────────────┤  │  │            │  │    Services      │  │  │
│  │  │  │ Stores (15) │  │  │            │  │                  │  │  │
│  │  │  ├─────────────┤  │  │            │  │  Git / Terminal  │  │  │
│  │  │  │ Hooks (19)  │  │  │            │  │  Claude / AI     │  │  │
│  │  │  └─────────────┘  │  │            │  │  Files / Search  │  │  │
│  │  └───────────────────┘  │            │  │  Agent / Hapi    │  │  │
│  └─────────────────────────┘            │  └──────────────────┘  │  │
│                                         └────────────────────────┘  │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                   Shared Types (16 modules)                   │   │
│  └──────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘

外部连接：
  ├── Git CLI ←→ simple-git
  ├── PTY ←→ node-pty (Shell/Agent CLI)
  ├── WebSocket ←→ Claude IDE Bridge
  ├── File System ←→ FileWatcher / LocalFileAccess
  └── Cloudflare Tunnel ←→ Hapi 远程共享
```

---

## 三层架构

灵枢遵循 Electron 的标准三层架构：

```
┌───────────────────┐
│  Renderer Process  │  React UI + 状态管理 + 用户交互
│  (src/renderer/)   │
├───────────────────┤
│   Preload Layer    │  ContextBridge API（~760 行，安全桥接）
│  (src/preload/)    │
├───────────────────┤
│   Main Process     │  Node.js 后端 + 系统 API + 进程管理
│  (src/main/)       │
└───────────────────┘
```

| 层级 | 职责 | 技术 |
|------|------|------|
| 渲染进程 | UI 渲染、状态管理、用户交互 | React 19, Zustand, Monaco, xterm.js |
| 预加载层 | API 暴露、安全桥接 | contextBridge, ipcRenderer |
| 主进程 | 系统 API、进程管理、文件操作 | Node.js, simple-git, node-pty |

---

## 代码规模统计

| 区域 | 文件数 | 代码行数 |
|------|--------|---------|
| 主进程 (`src/main`) | 35+ | ~8,000 |
| 渲染进程 (`src/renderer`) | 100+ | ~10,000 |
| 预加载层 (`src/preload`) | 2 | ~800 |
| 共享类型 (`src/shared`) | 16 | ~2,000 |
| **总计** | **153+** | **~21,000** |

---

## 设计决策

### 1. Git Worktree 隔离

**策略**：物理隔离 + 上下文隔离

每个 Worktree 拥有独立的：
- 物理文件目录
- 编辑器标签页和光标状态
- 终端会话
- Agent 对话上下文

**优势**：消除分支切换成本，支持真正的并行开发。

### 2. 面板状态保留

**策略**：切换时不销毁，使用 CSS `invisible` 隐藏

**原因**：终端和编辑器的初始化成本高昂，销毁后重建会导致明显卡顿和状态丢失。

### 3. 会话持久化

**策略**：Agent 对话支持跨会话恢复

**实现**：通过 Agent CLI 的 `--session-id` 和 `--resume` 参数恢复历史对话上下文。

### 4. IDE 深度集成

**策略**：WebSocket 实时双向通信

**实现**：ClaudeIdeBridge 通过 WebSocket 与 Claude Code 建立连接，实时同步编辑器选区、光标位置和工作区信息，让 Agent 具备完整的 IDE 感知能力。

### 5. 模块化架构

**策略**：主进程/渲染进程/预加载脚本严格职责分离

- 主进程：系统级操作、进程管理、文件 I/O
- 渲染进程：UI 渲染、状态管理、用户交互
- 预加载层：安全桥接，暴露最小必要 API

---

## 相关文档

- [主进程架构](./main-process-architecture)
- [渲染进程架构](./renderer-process-architecture)
- [IPC通信设计](./ipc-communication-design)

---

*本文档是灵枢项目的技术架构总览。*
