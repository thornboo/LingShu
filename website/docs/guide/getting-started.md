---
title: "快速开始"
sidebar_label: "快速开始"
---

# 快速开始

> 灵枢安装和首次使用指南 | 最后更新：2026-02-01

---

## 系统要求

### 运行要求

| 平台 | 最低版本 | 架构 |
|------|---------|------|
| macOS | 11.0 (Big Sur) | Intel (x64) / Apple Silicon (arm64) |
| Windows | 10 (1903+) | x64 |
| Linux | Ubuntu 20.04+ / Fedora 36+ | x64 |

### 前置依赖

- **Git** 2.20+（Worktree 功能依赖）
- **至少一个 AI Agent CLI**（可选，灵枢可辅助安装）：
  - [Claude Code](https://docs.anthropic.com/en/docs/claude-code) - 推荐
  - [Codex CLI](https://github.com/openai/codex)
  - [Gemini CLI](https://github.com/google/gemini-cli)

---

## 安装方式

### 方式一：从 Release 下载（推荐）

1. 前往 [GitHub Releases](https://github.com/thornboo/LingShu/releases) 页面
2. 根据平台下载对应安装包：

| 平台 | 安装包格式 |
|------|-----------|
| macOS | `.dmg` |
| Windows | `.exe` (NSIS 安装器) |
| Linux | `.AppImage` / `.deb` |

3. 安装并启动灵枢

### 方式二：从源码构建

**前置要求**：

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 10.26+
- Git 2.20+
- C/C++ 编译工具链（用于编译 `node-pty` 原生依赖）
  - **macOS**：Xcode Command Line Tools（`xcode-select --install`）
  - **Windows**：Visual Studio Build Tools + Python 3
  - **Linux**：`build-essential` 包

**构建步骤**：

```bash
# 1. 克隆仓库
git clone https://github.com/thornboo/LingShu.git
cd LingShu

# 2. 安装依赖
pnpm install

# 3. 开发模式运行
pnpm dev

# 4. 构建应用（可选）
pnpm build:mac    # macOS
pnpm build:win    # Windows
pnpm build:linux  # Linux
```

> **提示**：`pnpm install` 过程中会编译 `node-pty` 原生模块，如遇编译错误请确保已安装 C/C++ 编译工具链。

---

## 首次启动

启动灵枢后，你将看到主界面。接下来需要完成以下配置：

1. **添加 Git 仓库** — 详见 [界面概览](./interface-overview)
2. **配置 AI Agent** — 详见 [首次配置](./initial-configuration)

---

## 下一步

- 了解界面布局 → [界面概览](./interface-overview)
- 配置 Agent 和 API → [首次配置](./initial-configuration)
- 了解全部功能 → [功能说明](../features/code-editor)
- 学习详细教程 → [使用教程](../tutorials/basic-operations)
- 遇到问题？ → [常见问题](../project/faq)

---

*本文档帮助用户快速安装和启动灵枢。*
