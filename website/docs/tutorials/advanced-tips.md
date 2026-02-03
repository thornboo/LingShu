---
title: "高级技巧"
sidebar_label: "高级技巧"
---

# 高级技巧

> 进阶使用技巧 | 最后更新：2026-02-01

---

## 概述

本文档介绍灵枢的进阶使用技巧，帮助你提高开发效率。

---

## Agent 进阶技巧

### 高效提示词

#### 明确目标

```
❌ 帮我改一下代码
✅ 帮我把 src/utils/date.ts 中的 formatDate 函数改为支持自定义格式参数
```

#### 提供上下文

```
❌ 这里报错了
✅ 运行 npm test 时报错：TypeError: Cannot read property 'map' of undefined
   出现在 src/components/List.tsx 第 42 行
```

#### 分步骤执行

对于复杂任务，分步骤让 Agent 执行：

```
第一步：分析 src/api/ 目录下所有 API 的调用方式
第二步：找出没有错误处理的 API 调用
第三步：为每个 API 调用添加 try-catch 错误处理
```

### 使用 @mention

Claude Code 支持 @mention 语法：

```
请查看 @src/main/index.ts 并解释其启动流程
```

### 利用 IDE Bridge

Claude Code 可以感知你的编辑器状态：

1. 选中一段代码
2. 在 Agent 面板说"解释我选中的代码"
3. Claude 自动理解选区内容

---

## 多 Agent 协作

### 并行开发

利用 Worktree 隔离，让不同 Agent 并行工作：

```
Worktree: feature/login
  └── Claude Code 开发登录功能

Worktree: feature/dashboard
  └── Claude Code 开发仪表盘

Worktree: feature/api
  └── Codex CLI 开发 API 层
```

### Agent 选择策略

- **Claude Code**：复杂逻辑、需要理解上下文
- **Codex CLI**：代码生成、快速实现
- **Gemini CLI**：问答、文档生成

---

## Worktree 进阶

### 长期分支管理

对于长期维护的分支，保持 Worktree 常驻：

```
main/           ← 主分支，随时可切换
develop/        ← 开发分支
feature/xxx/    ← 临时功能分支
```

### 代码审查工作流

1. 保持当前工作在 Worktree A
2. 创建 Worktree B 切换到待审查分支
3. 在 Worktree B 中审查代码
4. 切回 Worktree A 继续工作

### 快速修复工作流

正在开发功能时需要紧急修复：

1. 当前工作自动保存在 Worktree A
2. 创建 Worktree B（基于 main）
3. 修复 Bug 并提交
4. 切回 Worktree A 继续功能开发

---

## 编辑器进阶

### 多光标编辑

- `Alt + 点击`：添加光标
- `Cmd/Ctrl + D`：选择下一个相同词
- `Cmd/Ctrl + Shift + L`：选择所有相同词

### 代码折叠

- `Cmd/Ctrl + Shift + [`：折叠当前区域
- `Cmd/Ctrl + Shift + ]`：展开当前区域
- `Cmd/Ctrl + K, Cmd/Ctrl + 0`：折叠所有
- `Cmd/Ctrl + K, Cmd/Ctrl + J`：展开所有

### 快速导航

- `Cmd/Ctrl + G`：跳转到行
- `Cmd/Ctrl + P`：快速打开文件
- `Cmd/Ctrl + Shift + O`：跳转到符号

---

## 终端进阶

### 链接跳转

终端中的文件路径可以点击跳转：

```bash
npm run build
# 输出：Error at src/main/index.ts:42:10
#       点击这个路径会打开文件并定位到第 42 行
```

### 命令历史

- `↑` / `↓`：浏览命令历史
- `Ctrl + R`：搜索命令历史

### 快速终端

不想切换面板时，使用 Agent 面板的快速终端：

1. 点击 Agent 面板底部的终端按钮
2. 执行命令
3. 关闭

---

## Git 进阶

### AI 提交信息

暂存文件后，点击 AI 图标自动生成规范的提交信息：

```
feat(auth): add login form validation

- Add email format validation
- Add password strength check
- Add error message display
```

### AI 分支名

创建分支时，描述功能让 AI 生成规范分支名：

```
输入：用户登录表单验证
输出：feature/login-form-validation
```

### 查看差异

点击变更文件查看详细差异：

- 红色背景：删除的行
- 绿色背景：新增的行
- 行号帮助定位位置

---

## 设置优化

### 自动保存

在 **设置 → 编辑器设置** 中开启自动保存，避免忘记保存。

### 悬浮设置窗口

将设置窗口切换为悬浮模式，边编辑边调整配置。

### 快捷键自定义

在 **设置 → 快捷键设置** 中自定义常用操作的快捷键。

---

## 效率提升建议

### 养成习惯

1. 每个功能一个 Worktree
2. 频繁小提交
3. 善用 AI 生成提交信息
4. 让 Agent 帮你写重复代码

### 键盘优先

- 使用快捷键切换面板
- 使用 `Cmd/Ctrl + P` 快速打开文件
- 使用终端执行命令而非 GUI 操作

### 分工协作

- 复杂逻辑让 AI 分析
- 简单重复让 AI 生成
- 人工审查 AI 产出

---

## 相关文档

- [基础操作](./basic-operations)
- [快捷键速查](./shortcuts)

---

*本文档介绍灵枢的进阶使用技巧。*
