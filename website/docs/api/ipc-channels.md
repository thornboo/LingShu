---
title: "IPC 通道列表"
sidebar_label: "IPC 通道列表"
---

# IPC 通道列表

> 完整的 IPC 通道参考 | 最后更新：2026-02-01

---

## 概述

灵枢使用 Electron IPC 进行进程间通信。所有通道常量定义在 `src/shared/types/ipc.ts`，共 **120+ 个通道**。

---

## 通道命名规范

```
<namespace>:<action>[-<qualifier>]

示例：
git:status          # Git 状态
git:commit          # Git 提交
terminal:create     # 创建终端
file:read           # 读取文件
```

---

## Git 通道

### 基础操作

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:status` | 获取仓库状态 | `repoPath: string` | `GitStatus` |
| `git:commit` | 提交更改 | `repoPath, message, options` | `void` |
| `git:push` | 推送到远程 | `repoPath, options` | `void` |
| `git:pull` | 拉取更新 | `repoPath, options` | `void` |
| `git:fetch` | 获取远程更新 | `repoPath` | `void` |
| `git:init` | 初始化仓库 | `repoPath` | `void` |

### 分支管理

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:branch:list` | 列出分支 | `repoPath` | `Branch[]` |
| `git:branch:create` | 创建分支 | `repoPath, branchName, startPoint?` | `void` |
| `git:branch:checkout` | 切换分支 | `repoPath, branchName` | `void` |

### 差异和日志

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:log` | 获取提交历史 | `repoPath, options` | `Commit[]` |
| `git:diff` | 获取差异 | `repoPath, options` | `string` |
| `git:diff:stats` | 差异统计 | `repoPath` | `DiffStats` |
| `git:file-diff` | 文件差异 | `repoPath, filePath` | `string` |
| `git:file-changes` | 文件变更列表 | `repoPath` | `FileChange[]` |

### 暂存区操作

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:stage` | 暂存文件 | `repoPath, filePaths` | `void` |
| `git:unstage` | 取消暂存 | `repoPath, filePaths` | `void` |
| `git:discard` | 丢弃更改 | `repoPath, filePaths` | `void` |

### 提交详情

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:commit:show` | 显示提交 | `repoPath, commitHash` | `CommitDetails` |
| `git:commit:files` | 提交文件列表 | `repoPath, commitHash` | `string[]` |
| `git:commit:diff` | 提交差异 | `repoPath, commitHash` | `string` |

### AI 辅助

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:generate-commit-msg` | 生成提交信息 | `repoPath, diff` | `string` |
| `git:generate-branch-name` | 生成分支名 | `repoPath, description` | `string` |
| `git:code-review:start` | 启动代码审查 | `repoPath, options` | `void` |
| `git:code-review:stop` | 停止代码审查 | `repoPath` | `void` |
| `git:code-review:data` | 审查数据推送 | - | `ReviewChunk` |

### GitHub 集成

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:gh:status` | GitHub CLI 状态 | - | `boolean` |
| `git:pr:list` | PR 列表 | `repoPath` | `PullRequest[]` |
| `git:pr:fetch` | 获取 PR | `repoPath, prNumber` | `void` |

### 克隆

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `git:clone` | 克隆仓库 | `url, targetPath, options` | `void` |
| `git:clone:progress` | 克隆进度推送 | - | `CloneProgress` |
| `git:validate-url` | 验证 URL | `url` | `boolean` |

---

## Worktree 通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `worktree:list` | 列出 Worktree | `repoPath` | `Worktree[]` |
| `worktree:add` | 创建 Worktree | `repoPath, options` | `Worktree` |
| `worktree:remove` | 删除 Worktree | `repoPath, worktreePath` | `void` |
| `worktree:activate` | 激活 Worktree | `worktreePath` | `void` |
| `worktree:merge` | 合并 Worktree | `repoPath, options` | `MergeResult` |
| `worktree:merge:state` | 合并状态 | `repoPath` | `MergeState` |
| `worktree:merge:conflicts` | 冲突列表 | `repoPath` | `ConflictFile[]` |
| `worktree:merge:conflictContent` | 冲突内容 | `repoPath, filePath` | `ConflictContent` |
| `worktree:merge:resolve` | 解决冲突 | `repoPath, filePath, resolution` | `void` |
| `worktree:merge:abort` | 中止合并 | `repoPath` | `void` |
| `worktree:merge:continue` | 继续合并 | `repoPath` | `void` |

---

## 文件通道

### 读写操作

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `file:read` | 读取文件 | `filePath` | `string` |
| `file:write` | 写入文件 | `filePath, content` | `void` |
| `file:create` | 创建文件 | `filePath, content?` | `void` |
| `file:createDir` | 创建目录 | `dirPath` | `void` |
| `file:delete` | 删除文件/目录 | `path` | `void` |
| `file:exists` | 检查存在 | `path` | `boolean` |

### 文件操作

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `file:rename` | 重命名 | `oldPath, newPath` | `void` |
| `file:move` | 移动 | `sourcePath, targetPath` | `void` |
| `file:copy` | 复制 | `sourcePath, targetPath` | `void` |
| `file:batchMove` | 批量移动 | `operations` | `void` |
| `file:batchCopy` | 批量复制 | `operations` | `void` |
| `file:checkConflicts` | 检查冲突 | `operations` | `ConflictInfo[]` |
| `file:list` | 列出目录 | `dirPath` | `FileInfo[]` |
| `file:revealInFileManager` | 在文件管理器中显示 | `path` | `void` |

### 文件监控

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `file:watch:start` | 启动监控 | `dirPath, options` | `void` |
| `file:watch:stop` | 停止监控 | `dirPath` | `void` |
| `file:change` | 文件变更推送 | - | `FileChangeEvent` |

---

## 终端通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `terminal:create` | 创建终端 | `options` | `string` (terminalId) |
| `terminal:write` | 写入终端 | `terminalId, data` | `void` |
| `terminal:resize` | 调整大小 | `terminalId, cols, rows` | `void` |
| `terminal:destroy` | 销毁终端 | `terminalId` | `void` |
| `terminal:data` | 终端输出推送 | - | `{ id, data }` |
| `terminal:exit` | 终端退出推送 | - | `{ id, exitCode }` |
| `terminal:getActivity` | 获取活动状态 | `terminalId` | `boolean` |

---

## Agent 通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `agent:list` | 获取 Agent 列表 | - | `AgentInfo[]` |
| `agent:stop:notification` | Agent 停止通知 | - | `{ agentId }` |
| `agent:status:update` | 状态更新推送 | - | `AgentStatus` |

---

## 应用控制通道

### 基础控制

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `app:getPath` | 获取应用路径 | `name` | `string` |
| `app:openPath` | 打开路径 | `path` | `void` |
| `app:setLanguage` | 设置语言 | `language` | `void` |
| `app:setProxy` | 设置代理 | `proxyUrl` | `void` |
| `app:testProxy` | 测试代理 | `proxyUrl` | `boolean` |

### 窗口关闭流程

| 通道 | 说明 | 方向 |
|------|------|------|
| `app:closeRequest` | 关闭请求 | Main → Renderer |
| `app:closeConfirm` | 确认关闭 | Renderer → Main |
| `app:closeResponse` | 关闭响应 | Renderer → Main |
| `app:closeSaveRequest` | 保存请求 | Main → Renderer |
| `app:closeSaveResponse` | 保存响应 | Renderer → Main |
| `app:updateAvailable` | 更新可用通知 | Main → Renderer |

---

## 窗口控制通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `window:minimize` | 最小化 | - | `void` |
| `window:maximize` | 最大化/还原 | - | `void` |
| `window:close` | 关闭窗口 | - | `void` |
| `window:isMaximized` | 是否最大化 | - | `boolean` |
| `window:maximizedChanged` | 最大化状态变更 | - | `boolean` |
| `window:openDevTools` | 打开开发者工具 | - | `void` |

---

## 对话框通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `dialog:openDirectory` | 打开目录选择 | `options` | `string \| null` |
| `dialog:openFile` | 打开文件选择 | `options` | `string \| null` |

---

## 设置通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `settings:read` | 读取设置 | - | `Settings` |
| `settings:write` | 写入设置 | `settings` | `void` |

---

## Claude Provider 通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `claude:provider:readSettings` | 读取配置 | - | `ClaudeSettings` |
| `claude:provider:apply` | 应用配置 | `settings` | `void` |
| `claude:provider:settingsChanged` | 配置变更推送 | - | `ClaudeSettings` |
| `claude:provider:listBackups` | 列出备份 | - | `Backup[]` |
| `claude:provider:restoreBackup` | 恢复备份 | `backupId` | `void` |
| `claude:provider:deleteBackup` | 删除备份 | `backupId` | `void` |

---

## Codex Provider 通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `codex:provider:readConfig` | 读取配置 | - | `CodexConfig` |
| `codex:provider:apply` | 应用配置 | `config` | `void` |
| `codex:provider:configChanged` | 配置变更推送 | - | `CodexConfig` |

---

## Gemini Provider 通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `gemini:provider:readSettings` | 读取配置 | - | `GeminiSettings` |
| `gemini:provider:apply` | 应用配置 | `settings` | `void` |
| `gemini:provider:settingsChanged` | 配置变更推送 | - | `GeminiSettings` |

---

## MCP 管理通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `claude:mcp:read` | 读取 MCP 配置 | - | `McpConfig` |
| `claude:mcp:sync` | 同步 MCP 配置 | `config` | `void` |
| `claude:mcp:upsert` | 更新/插入服务器 | `serverName, config` | `void` |
| `claude:mcp:delete` | 删除服务器 | `serverName` | `void` |

---

## Prompts 管理通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `claude:prompts:read` | 读取 Prompts | - | `Prompts` |
| `claude:prompts:write` | 写入 Prompts | `prompts` | `void` |
| `claude:prompts:backup` | 备份 Prompts | - | `void` |

---

## Plugins 管理通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `claude:plugins:list` | 列出已安装插件 | - | `Plugin[]` |
| `claude:plugins:setEnabled` | 启用/禁用插件 | `pluginId, enabled` | `void` |
| `claude:plugins:available` | 可用插件列表 | - | `Plugin[]` |
| `claude:plugins:install` | 安装插件 | `pluginId` | `void` |
| `claude:plugins:uninstall` | 卸载插件 | `pluginId` | `void` |
| `claude:plugins:marketplaces:list` | 市场列表 | - | `Marketplace[]` |
| `claude:plugins:marketplaces:add` | 添加市场 | `url` | `void` |
| `claude:plugins:marketplaces:remove` | 移除市场 | `url` | `void` |
| `claude:plugins:marketplaces:refresh` | 刷新市场 | - | `void` |

---

## MCP Bridge 通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `mcp:bridge:setEnabled` | 启用/禁用桥接 | `enabled` | `void` |
| `mcp:bridge:getStatus` | 获取桥接状态 | - | `BridgeStatus` |
| `mcp:selection:changed` | 选择变更推送 | - | `Selection` |
| `mcp:at:mentioned` | @提及推送 | - | `Mention` |
| `mcp:stopHook:set` | 设置停止钩子 | `callback` | `void` |
| `mcp:statusLineHook:set` | 设置状态行钩子 | `callback` | `void` |
| `mcp:statusLineHook:status` | 状态行钩子状态 | - | `HookStatus` |

---

## 搜索通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `search:files` | 搜索文件名 | `query, options` | `SearchResult[]` |
| `search:content` | 搜索文件内容 | `query, options` | `SearchResult[]` |

---

## CLI 工具通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `cli:detect` | 检测所有 CLI | - | `CliStatus[]` |
| `cli:detectOne` | 检测单个 CLI | `cliName` | `CliStatus` |
| `cli:install:status` | 安装状态 | `cliName` | `InstallStatus` |
| `cli:install` | 安装 CLI | `cliName` | `void` |
| `cli:uninstall` | 卸载 CLI | `cliName` | `void` |

---

## Shell 检测通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `shell:detect` | 检测可用 Shell | - | `ShellInfo[]` |
| `shell:resolveForCommand` | 解析命令 Shell | `command` | `ShellInfo` |

---

## 更新器通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `updater:check` | 检查更新 | - | `UpdateInfo` |
| `updater:downloadUpdate` | 下载更新 | - | `void` |
| `updater:quitAndInstall` | 退出并安装 | - | `void` |
| `updater:status` | 更新状态推送 | - | `UpdateStatus` |
| `updater:setAutoUpdateEnabled` | 设置自动更新 | `enabled` | `void` |

---

## Hapi 远程共享通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `hapi:checkGlobal` | 检查全局安装 | - | `boolean` |
| `happy:checkGlobal` | 检查 Happy 全局安装 | - | `boolean` |
| `hapi:start` | 启动服务 | `options` | `void` |
| `hapi:stop` | 停止服务 | - | `void` |
| `hapi:restart` | 重启服务 | - | `void` |
| `hapi:getStatus` | 获取状态 | - | `HapiStatus` |
| `hapi:statusChanged` | 状态变更推送 | - | `HapiStatus` |

---

## Cloudflared 隧道通道

| 通道 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `cloudflared:check` | 检查安装 | - | `boolean` |
| `cloudflared:install` | 安装 | - | `void` |
| `cloudflared:start` | 启动隧道 | `options` | `void` |
| `cloudflared:stop` | 停止隧道 | - | `void` |
| `cloudflared:getStatus` | 获取状态 | - | `TunnelStatus` |
| `cloudflared:statusChanged` | 状态变更推送 | - | `TunnelStatus` |

---

## 相关文档

- [IPC通信设计](../architecture/ipc-communication-design)
- [类型定义](./type-definitions)

---

*本文档列出灵枢所有 IPC 通道的完整参考。*
