---
title: "首次配置"
sidebar_label: "首次配置"
---

# 首次配置

> Agent 和 API 配置指南 | 最后更新：2026-02-01

---

## 配置流程概览

首次使用灵枢需要完成以下配置：

1. **添加 Git 仓库**
2. **安装 Agent CLI 工具**
3. **配置 API Key**

---

## 添加 Git 仓库

### 方式一：打开本地仓库

1. 点击仓库侧边栏的 **+** 按钮
2. 选择 **打开本地仓库**
3. 选择本地 Git 仓库目录
4. 仓库将出现在侧边栏列表中

### 方式二：克隆远程仓库

1. 点击仓库侧边栏的 **克隆** 按钮
2. 输入 Git 仓库 URL
3. 选择存储位置
4. 等待克隆完成

> **提示**：灵枢会自动检测目录是否为有效的 Git 仓库。

---

## 安装 Agent CLI

灵枢通过 CLI 工具与 AI Agent 交互。首次使用需要安装至少一个 Agent CLI。

### 自动检测

灵枢会自动检测系统中已安装的 Agent CLI：

- Claude Code (`claude`)
- Codex CLI (`codex`)
- Gemini CLI (`gemini`)

打开 **设置 → Agent 设置** 查看检测结果。

### 安装 Claude Code（推荐）

Claude Code 是灵枢的首选 Agent，享有最深度的集成：

```bash
# 使用 npm 安装
npm install -g @anthropic-ai/claude-code

# 验证安装
claude --version
```

或者在灵枢中使用安装向导：

1. 打开 **设置 → Agent 设置**
2. 找到 Claude Code
3. 点击 **安装** 按钮

### 安装其他 Agent

**Codex CLI**（示例）：

```bash
npm install -g @openai/codex
```

**Gemini CLI**（示例）：

```bash
npm install -g @google/gemini-cli
```

> **注意**：请根据实际使用的 CLI 工具名称进行安装。灵枢会自动检测 PATH 中的 `codex` 和 `gemini` 命令。

---

## 配置 API Key

### Claude API

有两种方式配置 Claude API：

**方式一：通过灵枢设置**

1. 打开 **设置 → Claude Provider**
2. 选择或添加 Provider
3. 填入 API Key 和 Base URL
4. 保存设置

**方式二：直接编辑配置文件**

配置文件位置：`~/.claude/settings.json`

### OpenAI API（用于 Codex）

1. 打开 **设置 → AI 设置**
2. 找到 Codex 相关配置（如果支持自定义 Provider）
3. 或者直接编辑配置文件：`~/.codex/auth.json`

```json
{
  "OPENAI_API_KEY": "sk-..."
}
```

### Google API（用于 Gemini）

1. 打开 **设置 → AI 设置**
2. 找到 Gemini 相关配置
3. 或者直接编辑配置文件：`~/.gemini/settings.json`

```json
{
  "apiKey": "AIza..."
}
```

---

## Claude 深度配置

Claude Code 作为首选 Agent，支持更多配置选项。

### API Provider 管理

1. 打开 **设置 → Claude Provider**
2. 查看和管理 API 配置
3. 支持多个 Provider 切换

配置文件位置：`~/.claude/settings.json`

### MCP 服务器配置

MCP (Model Context Protocol) 可以扩展 Claude 的工具能力：

1. 打开 **设置 → MCP 设置**
2. 添加 MCP 服务器
3. 配置服务器参数

配置文件位置：`~/.claude.json`

### Prompt 管理

管理项目级的 Claude 指令：

1. 打开 **设置 → Prompt 设置**
2. 编辑 `CLAUDE.md` 文件
3. 项目级指令会自动注入到 Claude 对话中

### Hook 注入

配置 Claude Code 的钩子行为：

1. 打开 **设置 → Hook 设置**
2. 添加或编辑 Hook 规则

配置文件位置：`~/.claude/hooks/`

---

## 验证配置

完成配置后，验证是否正常工作：

1. 选择一个仓库
2. 切换到 Agent 面板
3. 选择已配置的 Agent
4. 输入简单的测试消息（如"你好"）
5. 确认 Agent 正常响应

如果遇到问题，请检查：

- API Key 是否正确
- CLI 工具是否正确安装
- 网络连接是否正常（可能需要配置代理）

---

## 代理配置

如果需要通过代理访问 API：

1. 打开 **设置 → 通用设置**
2. 配置代理地址

或者设置环境变量：

```bash
export HTTP_PROXY=http://proxy:port
export HTTPS_PROXY=http://proxy:port
```

---

## 下一步

- 了解全部功能 → [功能说明](../features/code-editor)
- 学习详细教程 → [使用教程](../tutorials/basic-operations)
- 遇到问题？ → [常见问题](../project/faq)

---

*本文档帮助用户完成首次使用灵枢的配置工作。*
