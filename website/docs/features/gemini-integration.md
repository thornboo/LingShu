---
title: "Gemini CLI 集成"
sidebar_label: "Gemini CLI 集成"
---

# Gemini CLI 集成

> Google Gemini CLI 使用指南 | 最后更新：2026-02-02

---

## 概述

**Gemini CLI** 是 Google 推出的命令行工具，搭载了最新的 Gemini 3 系列模型。灵枢集成了 Gemini CLI，为您提供极速的 AI 辅助体验。

---

## 核心能力

目前，Gemini CLI 在灵枢中主要提供 **对话交互** 能力。

- **极速响应**：Gemini 3 Flash 模型提供了业界领先的响应速度。
- **长上下文**：支持处理超长上下文的对话。

> **注意**：与 Claude Code 和 Codex CLI 不同，Gemini CLI 目前主要作为对话助手使用，暂不支持直接的文件编辑和终端执行（待官方 CLI 更新支持）。

---

## AI 功能集成

在 **设置 (Settings)** -> **AI** 中，你可以将 Gemini CLI 配置为以下功能的后端：

1. **提交信息生成 (Commit Message Generator)**
2. **代码审查 (Code Review)**
3. **分支名生成 (Branch Name Generator)**

---

## 配置详解

### 模型选择 (Model)

灵枢目前支持以下 Gemini 模型：

- **gemini-3-pro-preview**：能力更强的专业版模型，适合处理复杂逻辑。
- **gemini-3-flash-preview**：速度极快的轻量版模型，适合快速问答和简单任务。

---

## 使用建议

- **快速问答**：使用 Flash 模型进行日常的代码查询和概念解释，体验秒回的快感。
- **提交信息生成**：Flash 模型非常适合快速生成规范的 Commit Message。
- **长文档分析**：利用 Gemini 的长窗口优势，将长文档或日志粘贴给它进行分析。

---

## 相关文档

- [Agent协作](./agent-collaboration)
- [Codex集成](./codex-integration)
- [设置系统](./settings-system)
