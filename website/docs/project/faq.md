---
title: "常见问题 (FAQ)"
sidebar_label: "常见问题 (FAQ)"
---

# 常见问题 (FAQ)

> 灵枢常见问题解答 | 最后更新：2026-02-01

---

## 安装问题

### Q: `pnpm install` 时 node-pty 编译失败怎么办？

`node-pty` 是原生 C++ 模块，需要编译工具链。

**macOS：**
```bash
xcode-select --install
```

**Windows：**
```bash
# 安装 Visual Studio Build Tools
npm install -g windows-build-tools
# 或手动安装 Visual Studio Build Tools + Python 3
```

**Linux (Ubuntu/Debian)：**
```bash
sudo apt-get install build-essential python3
```

安装编译工具后重新运行 `pnpm install`。

---

### Q: 支持哪些操作系统？

| 平台 | 最低版本 | 架构 |
|------|---------|------|
| macOS | 11.0 (Big Sur) | Intel (x64) / Apple Silicon (arm64) |
| Windows | 10 (1903+) | x64 |
| Linux | Ubuntu 20.04+ / Fedora 36+ | x64 |

---

### Q: 需要安装 Node.js 吗？

- **从 Release 下载的安装包**：不需要，Electron 已内置 Node.js
- **从源码构建**：需要 Node.js 20+ 和 pnpm 10.26+

---

## Agent 相关

### Q: 灵枢是否自带 AI 模型？

不，灵枢不自带 AI 模型。灵枢通过 CLI 工具与 AI 交互，你需要：

1. **安装 Agent CLI**：如 Claude Code、Codex CLI、Gemini CLI
2. **配置 API Key**：在设置中填入对应服务的 API Key

灵枢可以辅助检测和安装 Agent CLI 工具。

---

### Q: 如何配置 API Key？

1. 打开 **设置 → AI 设置**
2. 选择对应的 AI Provider
3. 填入你的 API Key
4. 保存设置

不同 Agent 的 API Key 配置方式：
- **Claude Code**：可在灵枢设置中管理，或直接在终端中运行 `claude` 进行配置
- **Codex CLI**：需要 OpenAI API Key
- **Gemini CLI**：需要 Google AI API Key

---

### Q: Claude Code 的 IDE Bridge 是什么？

IDE Bridge 是灵枢与 Claude Code 之间的 WebSocket 连接。它让 Claude 能够：

- 感知你当前打开的文件
- 读取你选中的代码
- 了解你的工作区目录结构

这意味着你可以说"帮我修改当前文件的第 42 行"，Claude 能准确理解上下文。

---

### Q: Agent 对话可以保存吗？

是的。灵枢支持会话持久化：

- 关闭应用后，Agent 对话历史会保存
- 下次打开同一个 Worktree 时，可以恢复之前的对话
- 通过 Agent CLI 的 `--session-id` / `--resume` 参数实现

---

### Q: 可以同时运行多个 Agent 吗？

可以。灵枢支持在不同 Worktree 中同时运行不同的 Agent：

- Worktree A 可以运行 Claude Code
- Worktree B 可以运行 Codex CLI
- 每个 Agent 在各自的 Worktree 中独立工作

---

## Git 和 Worktree

### Q: 什么是 Git Worktree？

Git Worktree 是 Git 内置功能，允许一个仓库同时拥有多个工作目录，每个目录对应一个分支。

传统方式：
```
一个目录 ← 需要 git checkout 切换分支
```

Worktree 方式：
```
仓库/
├── main/           ← 主分支目录
├── feature/login/  ← 功能分支独立目录
└── hotfix/bug-123/ ← 修复分支独立目录
```

灵枢将 Worktree 作为核心概念，每个 Worktree 拥有独立的编辑器、终端和 Agent 状态。

---

### Q: Worktree 会占用额外的磁盘空间吗？

Worktree 共享同一个 `.git` 目录，只有工作区文件占用额外空间。对于一般项目来说，额外占用的空间很少。

---

### Q: 删除 Worktree 会丢失代码吗？

删除 Worktree 只会删除物理目录，不会删除 Git 分支。你可以：

1. 在删除前确保代码已提交
2. 删除后，分支仍然存在于 Git 中
3. 需要时可以重新创建 Worktree

---

## 编辑器相关

### Q: 编辑器支持哪些语言？

Monaco Editor 原生支持 100+ 种语言的语法高亮。灵枢还通过 Shiki 增强了以下语言的高亮：

- Vue (`.vue`)
- Svelte (`.svelte`)
- Astro (`.astro`)
- 以及其他 Shiki 支持的语言

---

### Q: 如何修改编辑器主题？

1. 打开 **设置 → 外观设置**
2. 选择喜欢的主题或配色方案
3. 编辑器和终端的主题会自动同步

---

### Q: 文件编码不正确怎么办？

灵枢使用 `jschardet` 自动检测文件编码，并通过 `iconv-lite` 进行转换。如果检测不正确，可以尝试：

1. 在编辑器中手动选择编码
2. 确保文件确实是预期的编码格式

---

## 性能优化

### Q: 灵枢占用内存较高怎么办？

作为 Electron 应用，灵枢的基础内存占用约 200-400MB。以下方法可以减少内存占用：

1. **关闭不需要的 Worktree**：每个 Worktree 都有独立的终端和 Agent 实例
2. **关闭不使用的终端**：终端实例会持续占用内存
3. **减少同时打开的文件数**：关闭不需要的编辑器标签页
4. **停止不活跃的 Agent 会话**

---

### Q: 终端渲染卡顿怎么办？

灵枢的终端优先使用 WebGL 渲染。如果遇到卡顿：

1. 确保系统 GPU 驱动是最新版本
2. 灵枢会自动降级到 DOM 渲染（如果 WebGL 不可用）
3. 避免在终端中输出大量数据（如 `cat` 大文件）

---

### Q: 文件树加载很慢怎么办？

对于大型仓库（数万个文件）：

1. 确保 `.gitignore` 正确配置，排除 `node_modules` 等大目录
2. 文件监控会自动遵循 `.gitignore` 规则
3. 使用全局搜索（ripgrep）代替文件树浏览来查找文件

---

## 网络和代理

### Q: 如何配置代理？

灵枢支持 HTTP/HTTPS 代理配置：

1. 打开 **设置 → 通用设置**
2. 配置代理地址

或者通过环境变量：
```bash
export HTTP_PROXY=http://proxy:port
export HTTPS_PROXY=http://proxy:port
```

---

### Q: API 调用失败怎么办？

1. **检查 API Key**：确保 API Key 正确且未过期
2. **检查网络**：确保可以访问 API 服务地址
3. **检查代理**：如使用代理，确保代理配置正确
4. **查看日志**：在终端中查看 Agent CLI 的错误输出

---

## 其他

### Q: 灵枢是开源的吗？

是的，灵枢基于 MIT 协议开源，源代码托管在 GitHub。

关于开源致谢和第三方资源说明，请参阅 [NOTICE.md](https://github.com/thornboo/LingShu/blob/master/NOTICE.md)。

---

### Q: 如何参与贡献？

请参阅 [CONTRIBUTING.md](https://github.com/thornboo/LingShu/blob/master/CONTRIBUTING.md) 了解开发环境搭建和贡献流程。

---

### Q: 自动更新是如何工作的？

灵枢使用 `electron-updater` + GitHub Release 实现自动更新：

1. 应用启动时自动检查更新
2. 发现新版本时弹出更新通知
3. 用户确认后自动下载并安装
4. 重启应用完成更新

---

### Q: 遇到 Bug 如何反馈？

1. 前往 [GitHub Issues](https://github.com/thornboo/LingShu/issues) 页面
2. 创建新的 Issue
3. 描述问题复现步骤
4. 附上系统信息和错误日志

---

## 相关文档

- [快速开始](../guide/getting-started)
- [功能说明](../features/code-editor)
- [使用教程](../tutorials/basic-operations)

---

*本文档提供灵枢的常见问题解答。*
