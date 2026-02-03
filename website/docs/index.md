---
slug: /
title: "灵枢 (LingShu)"
sidebar_label: "首页"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

<p align="center">
  <img src={useBaseUrl('img/logo.png')} alt="灵枢 Logo" width="120" />
</p>

<h1 align="center">灵枢 (LingShu)</h1>

<p align="center">
  <strong>极简主义的多 Agent 协作编排框架</strong>
</p>

<p align="center">
  让用户只需要将想法转为现实，无需考虑底层工具配置和工作流搭建。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Electron-39-47848F?logo=electron&logoColor=white" alt="Electron" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white" alt="pnpm" />
  <img src="https://img.shields.io/badge/Biome-lint-60A5FA?logo=biome&logoColor=white" alt="Biome" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="License" />
</p>

---

<!-- TODO: 添加 GIF 演示 -->

## 核心特性

<table>
<tr>
<td width="50%">

### 🤖 多 Agent 协作

同时使用 Claude Code、Codex CLI、Gemini CLI 等多种 AI Agent，每个 Agent 在独立的 Worktree 中并行工作。

</td>
<td width="50%">

### 🌿 Git Worktree 隔离

每个分支拥有独立的物理目录、编辑器状态、终端会话和 Agent 上下文。告别 `git stash`，真正的并行开发。

</td>
</tr>
<tr>
<td width="50%">

### 📝 专业 IDE 体验

Monaco Editor（VS Code 同款）+ xterm.js 终端 + 文件树 + 版本控制。开箱即用的专业开发环境。

</td>
<td width="50%">

### 🔗 Claude 深度集成

IDE Bridge 实时同步编辑器状态，MCP 服务管理，Hook 注入，Prompt 管理——与 Claude Code 深度融合。

</td>
</tr>
<tr>
<td width="50%">

### 🎨 AI 增强功能

AI 生成提交信息、AI 生成分支名、流式代码审查。让 AI 融入你的每一步开发流程。

</td>
<td width="50%">

### 🌐 中文优先

原生中文体验，面向中文开发者设计，降低 AI 编程协作的使用门槛。

</td>
</tr>
</table>

---

## 功能截图

<details>
<summary><b>Agent 对话面板</b> - 与 AI Agent 实时对话</summary>

![Agent 面板](/img/feature-agents.png)

</details>

<details>
<summary><b>代码编辑器</b> - Monaco Editor 专业编辑体验</summary>

![代码编辑器](/img/feature-editor.png)

</details>

<details>
<summary><b>Git 版本控制</b> - 可视化 Git 操作</summary>

![Git 版本控制](/img/feature-git.png)

</details>

<details>
<summary><b>集成终端</b> - WebGL 高性能终端</summary>

![集成终端](/img/feature-terminal.png)

</details>

<details>
<summary><b>三向合并</b> - 可视化冲突解决</summary>

![三向合并](/img/feature-merge.png)

</details>

---

## 架构概览

```
┌──────────────────────────────────────────────────────────────┐
│                       Electron Shell                          │
│                                                              │
│  ┌───────────────────┐   IPC    ┌─────────────────────────┐  │
│  │  Renderer Process  │ ◀═════▶ │     Main Process         │  │
│  │                    │         │                          │  │
│  │  React 19          │         │  18 IPC Modules          │  │
│  │  100+ Components   │         │  Git / Terminal / Claude  │  │
│  │  15 Zustand Stores │         │  AI / Files / Search     │  │
│  │  19 Custom Hooks   │         │  Agent / Hapi / Updater  │  │
│  └───────────────────┘         └─────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐    │
│  │              Shared Types (16 modules)                │    │
│  └──────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

---

## 与同类产品对比

| 维度 | Cursor | Windsurf | VS Code + Copilot | **灵枢** |
|------|--------|----------|-------------------|---------|
| 定位 | AI 代码编辑器 | AI IDE | 插件增强 | **多 Agent 协作框架** |
| Agent 支持 | 内置 | 内置 | 插件 | **Claude + Codex + Gemini + 自定义** |
| 多 Agent 并行 | ❌ | ❌ | ❌ | **✅ Worktree 隔离并行** |
| Git Worktree | ❌ | ❌ | 插件 | **✅ 一等公民** |
| 会话持久化 | 部分 | 部分 | ❌ | **✅ 完整持久化** |
| 可视化编排 | ❌ | ❌ | ❌ | **✅ (规划中)** |
| 开源 | ❌ | ❌ | 部分 | **✅ MIT 协议** |
| 中文优先 | ❌ | ❌ | ❌ | **✅** |
| 零配置 | 部分 | 部分 | ❌ | **✅ (规划中)** |

---

## 项目愿景

**灵枢：下一代多 Agent 协作编排平台**

灵枢旨在填补人类想法与软件实现之间的鸿沟。通过并行编排多个 AI Agent，将软件开发从串行、手动的过程转变为并行、智能的协作流。

### 核心理念

1.  **并行优先**：无需等待任务逐一完成。灵枢将 Git Worktree 视为并行执行单元，允许多个 Agent 同时在不同分支上工作。
2.  **零配置**：开发者的时间应花在编码上，而非配置工具。灵枢内置了主流 AI Provider 和 MCP 服务的最佳实践预设。
3.  **内建质量**：从自动化的流式代码审查到严格的工作流阶段，质量控制贯穿于开发的每一个环节。
4.  **工作流编排**：超越简单的对话交互，灵枢编排复杂的开发工作流——从需求分析到方案设计、代码实现及最终验证。

### 产品矩阵

```
灵枢生态
├── LingShu Desktop（Electron 桌面应用）← 当前项目
│   ├── IDE 体验：文件树 + Monaco 编辑器 + 终端
│   ├── 可视化工作流编排
│   ├── 多 Agent 协作
│   └── 适合：GUI 用户、可视化需求
│
└── LingShu CLI（Node.js CLI 工具）[规划中]
    ├── Hook 系统
    ├── 多 Agent 流水线
    └── 适合：服务器环境、CLI 爱好者
```

---

## 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| 框架 | Electron | 39.2.7 |
| 前端 | React + TypeScript | 19.1.4 / 5.9.3 |
| 样式 | Tailwind CSS | 4.1.18 |
| 状态管理 | Zustand | 5.0.9 |
| 编辑器 | Monaco Editor | 0.55.1 |
| 终端 | xterm.js + node-pty | 6.1.0 / 1.1.0 |
| 语法高亮 | Shiki | 3.20.0 |
| 动画 | Framer Motion | 12.23.26 |
| Git | simple-git | 3.30.0 |
| 搜索 | @vscode/ripgrep | 1.17.0 |
| 构建 | electron-vite | 5.0.0 |

---

## 快速开始

### 从源码构建

```bash
# 前置要求：Node.js 20+, pnpm 10.26+, Git 2.20+

# 克隆仓库
git clone https://github.com/thornboo/LingShu.git
cd LingShu

# 安装依赖
pnpm install

# 开发模式
pnpm dev
```

### 构建应用

```bash
pnpm build:mac    # macOS (DMG)
pnpm build:win    # Windows (NSIS)
pnpm build:linux  # Linux (AppImage)
```

### 代码检查

```bash
pnpm lint         # 代码检查
pnpm lint:fix     # 自动修复
pnpm typecheck    # 类型检查
```

> **详细安装指南**请参阅 [快速开始](/docs/guide/getting-started)

---

## 路线图

- [x] **Phase 0**：基础能力 — ✅ 已完成
  - IDE 体验、Git Worktree、多 Agent 支持、Claude 深度集成
- [ ] **Phase 1**：零配置体验
  - API 预设系统、中转服务支持、多语言 UI
- [ ] **Phase 2**：工作流引擎
  - 四阶段工作流、方案包机制、验收体系
- [ ] **Phase 3**：质量控制
  - 多 Agent 流水线、Ralph Loop 质量门禁、规范注入
- [ ] **Phase 4**：可视化编排
  - 拖拽式工作流、模板市场、实时进度可视化

> **详细进度**请参阅 [实现状态](/docs/project/implementation-status)

---

## 文档

### 用户文档

- [快速开始](/docs/guide/getting-started) — 安装和首次配置
- [界面概览](/docs/guide/interface-overview) — 主界面区域说明
- [首次配置](/docs/guide/initial-configuration) — API Key 和 Agent 配置
- [常见问题](/docs/project/faq) — FAQ
- [产品愿景](/docs/project/product-vision) — 产品规划

### 功能说明

- [代码编辑器](/docs/features/code-editor) — Monaco Editor 功能
- [集成终端](/docs/features/integrated-terminal) — xterm.js 终端功能
- [Git 版本控制](/docs/features/git-version-control) — Git 操作详解
- [Worktree 管理](/docs/features/worktree-management) — Git Worktree 隔离
- [Agent 协作](/docs/features/agent-collaboration) — 多 Agent 协作
- [Hapi 远程共享](/docs/features/hapi-remote-sharing) — Web/Telegram 远程共享
- [Claude 集成](/docs/features/claude-integration) — Claude 深度集成
- [Codex 集成](/docs/features/codex-integration) — Codex CLI 指南
- [Gemini 集成](/docs/features/gemini-integration) — Gemini CLI 指南
- [代码审查](/docs/features/code-review) — AI 代码审查
- [设置系统](/docs/features/settings-system) — 设置页面详解

### 使用教程

- [基础操作](/docs/tutorials/basic-operations) — 日常开发工作流
- [高级技巧](/docs/tutorials/advanced-tips) — 进阶使用技巧
- [快捷键速查](/docs/tutorials/shortcuts) — 快捷键参考

### 开发文档

- [系统架构](/docs/architecture/system-architecture) — 整体技术架构
- [主进程架构](/docs/architecture/main-process-architecture) — Main Process 详解
- [渲染进程架构](/docs/architecture/renderer-process-architecture) — Renderer Process 详解
- [IPC 通信设计](/docs/architecture/ipc-communication-design) — IPC 通道设计
- [实现状态](/docs/project/implementation-status) — 功能实现进度
- [设计系统](/docs/ui/design-system) — UI 设计规范
- [组件规范](/docs/ui/component-guidelines) — 组件使用规范
- [层级管理](/docs/ui/z-index-management) — z-index 规范
- [IPC 通道列表](/docs/api/ipc-channels) — 完整 IPC 通道参考
- [类型定义](/docs/api/type-definitions) — 共享类型说明
- [状态管理](/docs/api/state-management) — Zustand Store API
- [开发规范](/docs/project/development-guidelines) — 代码与文档规范
- [贡献指南](/docs/project/contributing) — 如何参与贡献
- [变更日志](/docs/project/changelog) — 版本变更记录

---

## 参与贡献

我们欢迎各种形式的贡献！请参阅 [贡献指南](/docs/project/contributing) 了解：

- 开发环境搭建
- 代码规范和提交规范
- Pull Request 流程
- Electron 开发注意事项

---

## 致谢

关于开源致谢和第三方资源说明，请参阅 [NOTICE.md](https://github.com/thornboo/LingShu/blob/master/NOTICE.md)。

---

## License

[MIT License](https://github.com/thornboo/LingShu/blob/master/LICENSE) - Copyright (c) 2026 LingShu Contributors
