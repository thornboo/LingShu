---
title: "IPC 通信设计"
sidebar_label: "IPC 通信设计"
---

# IPC 通信设计

> IPC 通信机制详解 | 最后更新：2026-02-01

---

## 概述

灵枢使用 Electron 的 IPC（Inter-Process Communication）机制在渲染进程和主进程之间通信。预加载脚本（Preload）作为安全桥接层。

---

## IPC 模块架构

灵枢共有 **18 个 IPC 处理模块**，统一在 `src/main/ipc/index.ts` 注册：

```
src/main/ipc/
├── index.ts            # 统一注册入口
├── git.ts              # Git 操作（20+ 通道）
├── worktree.ts         # Worktree 管理（10+ 通道）
├── terminal.ts         # 终端控制（6 通道）
├── files.ts            # 文件系统（15+ 通道）
├── settings.ts         # 设置持久化（2 通道）
├── app.ts              # 应用控制（8 通道）
├── window.ts           # 窗口管理（6 通道）
├── dialog.ts           # 文件对话框（2 通道）
├── notification.ts     # 通知系统（4 通道）
├── shell.ts            # Shell 检测（2 通道）
├── agent.ts            # Agent 注册（1 通道）
├── cli.ts              # CLI 工具（4 通道）
├── updater.ts          # 自动更新（5 通道）
├── claudeProvider.ts   # Claude API 配置（4 通道）
├── claudeConfig.ts     # MCP/Prompts/Plugins/Hooks（15+ 通道）
├── codexProvider.ts    # Codex 配置（3 通道）
├── geminiProvider.ts   # Gemini 配置（3 通道）
├── search.ts           # 搜索功能（2 通道）
└── hapi.ts             # Hapi 集成（7 通道）
```

---

## 通信模式

### 请求-响应模式（同步调用）

```typescript
// 渲染进程
const result = await window.api.git.status(repoPath);

// Preload 层
ipcRenderer.invoke('git:status', repoPath);

// 主进程
ipcMain.handle('git:status', async (event, repoPath) => {
  return await gitService.status(repoPath);
});
```

### 主动推送模式（事件通知）

```typescript
// 主进程
webContents.send('file:changed', { path, type });

// 渲染进程
window.api.file.onChanged((data) => {
  // 处理文件变更
});

// Preload 层
ipcRenderer.on('file:changed', (event, data) => callback(data));
```

### 双向桥接模式（WebSocket）

```
Renderer ↔ IPC ↔ ClaudeIdeBridge ↔ WebSocket ↔ Claude Code
```

---

## 预加载层 API

预加载脚本 (`src/preload/index.ts`) 约 760 行代码，通过 `contextBridge` 暴露安全的 API。

### API 命名空间

| 命名空间 | 方法数 | 职责 |
|---------|--------|------|
| `git` | 30+ | Git 版本控制（status/commit/push/diff/log...） |
| `worktree` | 8 | Worktree CRUD + 合并 |
| `file` | 20+ | 文件读写 + 目录操作 |
| `terminal` | 6 | 终端创建/写入/销毁 |
| `agent` | 3 | Agent 列表/状态/通知 |
| `app` | 6 | 应用控制（重启/退出/版本） |
| `dialog` | 2 | 文件选择对话框 |
| `settings` | 2 | 设置读写 |
| `window` | 6 | 窗口控制（最大化/最小化/全屏） |
| `notification` | 4 | 系统通知 |
| `updater` | 6 | 自动更新 |
| `claudeProvider` | 6 | Claude API 配置 |
| `claudeConfig` | 15+ | MCP/Prompts/Plugins/Hooks 配置 |
| `codexProvider` | 3 | Codex API 配置 |
| `geminiProvider` | 3 | Gemini API 配置 |
| `mcp` | 7 | MCP 桥接 |
| `search` | 2 | 全文搜索 |
| `hapi` | 7 | Hapi 远程共享 |
| `cloudflared` | 6 | Cloudflare 隧道 |
| `shell` | 4 | Shell 检测和工具 |
| `cli` | 4 | CLI 工具检测/安装 |
| `env` | 3 | 环境变量（platform/arch/version） |

---

## 核心 IPC 通道参考

### Git 通道

| 通道 | 方向 | 说明 |
|------|------|------|
| `git:status` | invoke | 获取 Git 状态 |
| `git:diff` | invoke | 获取差异 |
| `git:commit` | invoke | 提交更改 |
| `git:push` | invoke | 推送到远程 |
| `git:pull` | invoke | 拉取更新 |
| `git:log` | invoke | 获取提交历史 |
| `git:generate-commit-msg` | invoke | AI 生成提交信息 |
| `git:code-review-start` | invoke | 启动流式代码审查 |

### Terminal 通道

| 通道 | 方向 | 说明 |
|------|------|------|
| `terminal:create` | invoke | 创建终端实例 |
| `terminal:write` | invoke | 写入终端 |
| `terminal:resize` | invoke | 调整终端大小 |
| `terminal:destroy` | invoke | 销毁终端 |
| `terminal:data` | push | 终端输出数据 |
| `terminal:exit` | push | 终端退出事件 |

### File 通道

| 通道 | 方向 | 说明 |
|------|------|------|
| `file:read` | invoke | 读取文件内容 |
| `file:write` | invoke | 写入文件 |
| `file:list` | invoke | 列出目录 |
| `file:watch` | invoke | 启动文件监控 |
| `file:changed` | push | 文件变更通知 |

### Worktree 通道

| 通道 | 方向 | 说明 |
|------|------|------|
| `worktree:list` | invoke | 列出所有 Worktree |
| `worktree:create` | invoke | 创建 Worktree |
| `worktree:remove` | invoke | 删除 Worktree |
| `worktree:activate` | invoke | 激活 Worktree |
| `worktree:merge` | invoke | 合并 Worktree |

---

## 通道命名规范

```
<namespace>:<action>[-<qualifier>]

示例：
git:status          # Git 状态
git:commit          # Git 提交
terminal:create     # 创建终端
terminal:data       # 终端数据
file:read           # 读取文件
file:changed        # 文件变更事件
```

---

## 新增 IPC 通道步骤

1. **定义通道常量**：`src/shared/types/ipc.ts`
   ```typescript
   export const IPC_CHANNELS = {
     MY_NEW_CHANNEL: 'my:new-channel',
   };
   ```

2. **实现处理器**：`src/main/ipc/my.ts`
   ```typescript
   ipcMain.handle(IPC_CHANNELS.MY_NEW_CHANNEL, async (event, args) => {
     // 实现逻辑
   });
   ```

3. **暴露 API**：`src/preload/index.ts`
   ```typescript
   my: {
     newAction: (args) => ipcRenderer.invoke(IPC_CHANNELS.MY_NEW_CHANNEL, args),
   }
   ```

4. **渲染进程调用**
   ```typescript
   const result = await window.api.my.newAction(args);
   ```

---

## 安全注意事项

1. **最小权限原则**：只暴露必要的 API
2. **参数校验**：主进程验证所有传入参数
3. **路径白名单**：Git 操作限制在授权目录
4. **避免 nodeIntegration**：始终使用 preload 桥接

---

## 相关文档

- [系统架构](./system-architecture)
- [主进程架构](./main-process-architecture)

---

*本文档介绍灵枢的 IPC 通信设计。*
