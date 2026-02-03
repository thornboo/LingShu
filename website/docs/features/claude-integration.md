---
title: "Claude 集成"
sidebar_label: "Claude 集成"
---

# Claude 集成

> Claude Code 深度集成功能 | 最后更新：2026-02-01

---

## 概述

Claude Code 是灵枢的首选 Agent，享有最深度的集成支持。

---

## IDE Bridge

IDE Bridge 是灵枢与 Claude Code 之间的 WebSocket 连接，让 Claude 具备完整的 IDE 感知能力。

### 功能

- **编辑器感知**：Claude 可以感知你当前打开的文件
- **选区同步**：Claude 可以读取你选中的代码
- **光标位置**：Claude 知道你的光标在哪里
- **工作区感知**：Claude 了解工作区目录结构

### 使用场景

有了 IDE Bridge，你可以这样与 Claude 交互：

```
"帮我修改当前文件的第 42 行"
"解释一下我选中的这段代码"
"在当前光标位置添加一个函数"
```

Claude 能准确理解这些上下文相关的指令。

---

## API Provider 管理

在灵枢中可视化管理 Claude API 配置。

### 打开设置

1. 打开 **设置 → Claude Provider**
2. 查看和管理 API 配置

### 配置内容

- **API Key**：Claude API 密钥
- **Base URL**：API 端点地址（用于中转服务）
- **模型选择**：选择使用的模型版本

### 配置文件位置

```
~/.claude/settings.json
```

---

## MCP 服务器管理

MCP (Model Context Protocol) 可以扩展 Claude 的工具能力。

### 什么是 MCP

MCP 是 Anthropic 推出的协议，允许 Claude 使用外部工具：

- 文件系统访问
- 数据库查询
- API 调用
- 自定义工具

### 配置 MCP 服务器

1. 打开 **设置 → MCP 设置**
2. 点击 **添加服务器**
3. 配置服务器参数：
   - 服务器名称
   - 命令
   - 参数
   - 环境变量

### 配置文件位置

```
~/.claude.json
```

### 示例配置

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/directory"]
    }
  }
}
```

---

## Prompt 管理

管理项目级的 Claude 指令。

### 什么是 Prompt

Prompt 是指 `CLAUDE.md` 文件，包含项目特定的指令：

- 项目背景信息
- 代码规范
- 技术栈说明
- 特殊注意事项

### 编辑 Prompt

1. 打开 **设置 → Prompt 设置**
2. 编辑 `CLAUDE.md` 文件内容
3. 保存后，指令会自动注入到 Claude 对话中

### Prompt 层级

灵枢支持多层级 Prompt：

- **全局 Prompt**：`~/.claude/CLAUDE.md`
- **项目 Prompt**：项目根目录的 `CLAUDE.md`

项目 Prompt 会覆盖全局 Prompt 中的冲突配置。

---

## Hook 注入

配置 Claude Code 的钩子行为。

### 什么是 Hook

Hook 是在 Claude 执行特定操作时触发的自定义逻辑：

- 任务开始前
- 任务完成后
- 文件修改前
- 命令执行前

### 配置 Hook

1. 打开 **设置 → Hook 设置**
2. 添加或编辑 Hook 规则
3. 配置触发条件和执行脚本

### 配置文件位置

```
~/.claude/hooks/
```

---

## 插件管理

管理 Claude 插件扩展。

### 插件浏览器

1. 打开 **设置 → 插件设置**
2. 浏览可用插件
3. 点击安装/卸载

### 已安装插件

查看和管理已安装的插件。

---

## 状态监控

灵枢提供 Claude 执行状态的实时监控：

### 状态行

Agent 面板底部显示当前状态：

- **空闲**：等待输入
- **思考中**：Claude 正在分析
- **执行中**：Claude 正在执行操作
- **完成**：任务完成

### 任务通知

配置任务完成后的通知：

- 系统通知
- 声音提醒
- 自定义 Hook

---

## 相关文档

- [Agent协作](./agent-collaboration)
- [首次配置](../guide/initial-configuration)

---

*本文档介绍灵枢与 Claude Code 的深度集成功能。*
