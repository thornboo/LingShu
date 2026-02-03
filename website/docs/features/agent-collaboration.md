---
title: "Agent 协作"
sidebar_label: "Agent 协作"
---

# Agent 协作

> 多 Agent 使用指南 | 最后更新：2026-02-01

---

## 概述

灵枢支持多种 AI Agent，让你可以根据任务选择最合适的 Agent。

![Agent 面板](/img/screenshot-agents.png)

---

## 支持的 Agent

| Agent | 对话 | 代码编辑 | 终端执行 | 文件写入 |
|-------|:----:|:-------:|:-------:|:-------:|
| **Claude Code** | ✅ | ✅ | ✅ | ✅ |
| **Codex CLI** | ✅ | ✅ | ✅ | ✅ |
| **Gemini CLI** | ✅ | - | - | - |
| **自定义 CLI** | ✅ | - | - | - |

### Claude Code

Claude Code 是灵枢的首选 Agent，享有最深度的集成：

- 完整的对话、编辑、终端、文件写入能力
- IDE Bridge 实时同步编辑器状态
- MCP 服务扩展
- Hook 注入系统

详见 [Claude集成](./claude-integration)。

### Codex CLI

OpenAI 的 Codex CLI，具备完整的代码生成能力：

- 支持代码生成和修改
- 可执行终端命令
- 可写入文件

详见 [Codex集成](./codex-integration)。

### Gemini CLI

Google 的 Gemini CLI，目前主要支持对话功能。

详见 [Gemini集成](./gemini-integration)。

### 自定义 CLI

灵枢支持注册自定义 CLI 工具作为 Agent。

---

## 启动 Agent 会话

1. 切换到 **Agent 面板**（侧边栏 💬 图标）
2. 在 Agent 选择器中选择要使用的 Agent
3. Agent 将在当前 Worktree 目录下启动

### Agent 与 Worktree 绑定

每个 Worktree 拥有独立的 Agent 会话：

```
Worktree A ←→ Session A ←→ Agent Instance A
Worktree B ←→ Session B ←→ Agent Instance B
```

这意味着：
- 切换 Worktree 会自动切换到对应的 Agent 会话
- 不同 Worktree 的 Agent 上下文互不干扰
- 可以在不同 Worktree 中使用不同的 Agent

---

## 与 Agent 对话

Agent 面板本质上是一个增强的终端，直接与 Agent CLI 交互：

1. 在输入区域输入你的需求
2. Agent 理解上下文并执行操作
3. 执行结果实时显示在终端中

### 有效的提示技巧

- **明确目标**：清楚说明你想要什么
- **提供上下文**：说明相关文件和背景
- **分步骤**：复杂任务拆分成小步骤

示例：
```
帮我在 src/components/ 目录下创建一个 Button 组件，
使用 TypeScript 和 Tailwind CSS，
支持 primary 和 secondary 两种样式。
```

---

## 会话管理

### 新建会话

点击 **+** 按钮创建新的 Agent 会话。

### 切换会话

在会话栏点击不同会话切换。

### 会话分组

将相关会话归入同一分组：

1. 右键点击会话
2. 选择 **移动到分组**
3. 选择或创建分组

### 会话持久化

灵枢支持会话持久化：

- 关闭应用后，对话历史会保存
- 下次打开同一个 Worktree 时可恢复之前的对话
- 通过 Agent CLI 的 `--session-id` / `--resume` 参数实现

---

## 多 Agent 并行

灵枢的 Worktree 隔离机制支持真正的多 Agent 并行：

```
仓库
├── feature/login      → Claude Code 开发登录功能
├── feature/dashboard  → Codex CLI 开发仪表盘
└── hotfix/bug-123     → Claude Code 修复 Bug
```

各 Agent 在独立的目录中工作，互不干扰。

---

## 快速终端

在 Agent 面板中，无需切换到终端面板即可执行命令：

1. 点击 Agent 面板底部的 **终端** 按钮
2. 在弹出的快速终端中输入命令
3. 执行完毕后关闭

快速终端适合执行简单的命令，如 `npm install`、`git status` 等。

---

## 状态行

Agent 面板底部的状态行显示当前执行状态：

- **空闲**：Agent 等待输入
- **执行中**：Agent 正在执行任务
- **错误**：执行过程中出现错误

---

## 相关文档

- [Claude集成](./claude-integration)
- [Worktree管理](./worktree-management)
- [集成终端](./integrated-terminal)

---

*本文档介绍灵枢的多 Agent 协作功能。*
