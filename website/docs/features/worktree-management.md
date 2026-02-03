---
title: "Worktree 管理"
sidebar_label: "Worktree 管理"
---

# Worktree 管理

> Git Worktree 功能详解 | 最后更新：2026-02-01

---

## 什么是 Git Worktree

Git Worktree 是 Git 内置功能，允许一个仓库同时拥有多个工作目录，每个目录对应一个分支。

### 传统方式 vs Worktree 方式

**传统方式**：
```
一个目录 ← 需要 git checkout 切换分支
         ← 切换前必须 stash 或提交
         ← 状态丢失，需要重新打开文件
```

**Worktree 方式**：
```
仓库/
├── main/           ← 主分支目录
├── feature/login/  ← 功能分支独立目录
└── hotfix/bug-123/ ← 修复分支独立目录
```

---

## 灵枢中的 Worktree

在灵枢中，Worktree 是一等公民。每个 Worktree 拥有完全独立的：

| 资源 | 隔离方式 |
|------|---------|
| 文件系统 | 物理目录隔离 |
| 编辑器状态 | 标签页、光标位置独立保存 |
| 终端会话 | 独立的终端实例 |
| Agent 上下文 | 独立的对话会话 |

![Worktree 管理](/img/screenshot-worktree.png)

---

## 创建 Worktree

1. 在工作区侧边栏，点击 **+** 按钮
2. 填写新分支名称
3. 选择基于哪个分支创建（默认为当前分支）
4. 点击 **创建**

灵枢会自动：
- 创建新的 Git 分支
- 创建独立的物理目录
- 切换到新的 Worktree

### Worktree 目录结构

```
项目目录/
├── .git/                    ← 共享的 Git 数据
├── main/                    ← 主分支 Worktree
│   └── (项目文件)
├── feature-login/           ← 功能分支 Worktree
│   └── (项目文件)
└── hotfix-bug-123/          ← 修复分支 Worktree
    └── (项目文件)
```

---

## 切换 Worktree

1. 在工作区侧边栏查看 Worktree 列表
2. 点击目标 Worktree 卡片
3. 编辑器、终端、Agent 状态自动切换

### 状态保存和恢复

切换 Worktree 时：

- **当前 Worktree**：状态自动保存（打开的文件、光标位置、终端内容）
- **目标 Worktree**：状态自动恢复

这意味着你可以随时在不同分支间切换，而不会丢失任何工作状态。

---

## 并行开发

Worktree 的核心优势是支持真正的并行开发：

```
主分支 (main)
├── feature/login     → Worktree A（独立目录 + 编辑器 + 终端 + Agent）
├── feature/dashboard → Worktree B（独立目录 + 编辑器 + 终端 + Agent）
└── hotfix/bug-123    → Worktree C（独立目录 + 编辑器 + 终端 + Agent）
```

### 使用场景

- **功能开发**：同时开发多个功能，无需频繁切换
- **Bug 修复**：紧急修复时无需中断当前工作
- **代码审查**：审查他人代码时保持自己的工作不受影响
- **AI 并行**：让不同 Agent 在不同 Worktree 中并行工作

---

## 合并 Worktree

完成功能开发后，将 Worktree 合并到目标分支：

1. 在 Worktree 卡片上点击 **合并** 按钮
2. 选择目标分支（如 `main`）
3. 如有冲突，使用三向合并编辑器解决
4. 确认合并

### 三向合并编辑器

![三向合并](/img/feature-merge.png)

合并冲突时，灵枢提供三向合并编辑器：

- **左侧 (Ours)**：当前分支的内容
- **中间 (Result)**：合并结果
- **右侧 (Theirs)**：目标分支的内容

操作方式：
- 点击左侧按钮：接受当前分支的内容
- 点击右侧按钮：接受目标分支的内容
- 直接编辑中间区域：手动解决冲突

---

## 删除 Worktree

不再需要的 Worktree 可以删除：

1. 在 Worktree 卡片上点击 **删除** 按钮
2. 确认删除操作

### 注意事项

- 删除 Worktree 会删除对应的物理目录
- Git 分支**不会**被删除（可以稍后重新创建 Worktree）
- 删除前请确保已提交或合并需要保留的更改

---

## 磁盘空间

### Worktree 占用的空间

- Worktree 共享同一个 `.git` 目录
- 只有工作区文件占用额外空间
- 对于一般项目，额外占用的空间很少

### 清理建议

- 定期删除不再使用的 Worktree
- 完成合并后及时清理功能分支

---

## 相关文档

- [Git版本控制](./git-version-control)
- [Agent协作](./agent-collaboration)

---

*本文档介绍灵枢的 Git Worktree 管理功能。*
