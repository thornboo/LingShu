---
title: "集成终端"
sidebar_label: "集成终端"
---

# 集成终端

> xterm.js 终端功能详解 | 最后更新：2026-02-01

---

## 概述

灵枢基于 xterm.js 提供高性能集成终端，无需切换窗口即可执行命令。

![集成终端](/img/screenshot-terminal.png)

---

## 核心特性

### 高性能渲染

- **WebGL 渲染**：优先使用 GPU 加速渲染
- **DOM 降级**：WebGL 不可用时自动降级到 DOM 渲染
- **性能优化**：`requestAnimationFrame` 缓冲合并

### 多终端管理

- **多实例**：同时运行多个终端
- **独立会话**：每个终端实例独立运行
- **标签切换**：在终端标签栏点击切换

### Shell 检测

灵枢自动检测系统 Shell：

| 平台 | 支持的 Shell |
|------|-------------|
| macOS | zsh, bash, fish |
| Linux | bash, zsh, fish, sh |
| Windows | PowerShell, cmd |

---

## 链接识别

终端支持智能链接识别：

- **文件路径**：识别 `file.ts:10:5` 格式
- **点击跳转**：点击链接直接在编辑器中打开对应位置
- **URL 识别**：识别 HTTP/HTTPS 链接

示例：
```
Error at src/main/index.ts:42:10
       ↑ 点击跳转到 index.ts 第 42 行第 10 列
```

---

## 快速终端

Agent 面板提供快速终端功能：

1. 点击 Agent 面板底部的终端按钮
2. 在弹出的快速终端中输入命令
3. 执行完毕后关闭

快速终端无需切换面板，适合快速执行简单命令。

---

## 主题同步

终端配色与编辑器主题自动同步：

- 使用 Ghostty 终端主题
- 支持亮色/暗色模式
- 保持 IDE 整体视觉一致性

---

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `` Cmd/Ctrl + ` `` | 切换终端面板 |
| `Cmd/Ctrl + Shift + T` | 新建终端 |
| `Cmd/Ctrl + C` | 复制 / 中断命令 |
| `Cmd/Ctrl + V` | 粘贴 |
| `Cmd/Ctrl + K` | 清屏 |

### macOS 风格快捷键

终端针对 macOS 进行了快捷键优化：

- `Cmd + C`：复制（有选中内容时）/ 中断（无选中内容时）
- `Cmd + V`：粘贴
- `Cmd + A`：全选
- `Cmd + K`：清屏

---

## Worktree 绑定

每个 Worktree 拥有独立的终端会话：

- 终端自动在 Worktree 目录下启动
- 切换 Worktree 时终端状态保留
- 各 Worktree 的终端互不干扰

---

## 性能优化建议

### 避免大量输出

终端不适合显示大量数据：

```bash
# 不推荐
cat large-file.txt

# 推荐
head -n 100 large-file.txt
less large-file.txt
```

### GPU 驱动

确保系统 GPU 驱动是最新版本，以获得最佳 WebGL 渲染性能。

---

## 相关文档

- [Agent协作](./agent-collaboration)
- [快捷键速查](../tutorials/shortcuts)

---

*本文档介绍灵枢的集成终端功能。*
