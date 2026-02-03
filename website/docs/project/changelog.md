---
title: "变更日志"
sidebar_label: "变更日志"
---

# 变更日志

本项目的所有重要变更都会记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

> 英文版本请参阅 [CHANGELOG.md](https://github.com/thornboo/LingShu/blob/master/CHANGELOG.md)

## [未发布]

### 新增
- 完善文档体系（architecture、getting-started、features、user-guide、faq 等）
- 新增功能实现进度跟踪文档
- 文档站点改造：文档源收敛到 `website/`（中文 `website/docs/`；英文 `website/i18n/en/docusaurus-plugin-content-docs/current/`）

### 变更
- 重写系统架构文档，更新为 LingShu 架构文档
- 重写 README.md，全面展示项目特性
- 扩充 CONTRIBUTING.md，添加 Electron 开发注意事项
- 开发规范更新：代码注释语言改为英文

### 修复
- 移除 README.md 中错误的 better-sqlite3 技术栈引用

## [0.1.0] - 2026-01-30

### 初始版本发布

灵枢 v0.1.0 正式发布，提供了完整的 IDE 体验和多 Agent 协作基础能力。

#### IDE 核心体验

- **Monaco 代码编辑器**：本地 Worker 配置、Shiki 语法增强、Ghostty 主题同步
- **xterm.js 集成终端**：WebGL 渲染优先、链接识别（`file.ts:10:5` 点击跳转）、macOS 快捷键优化
- **文件树浏览**：目录展开/收起、文件类型图标、编码检测（jschardet + iconv-lite）
- **标签页管理**：多标签页、拖拽排序、未保存提醒
- **自动保存**：防抖自动保存机制
- **全局搜索**：ripgrep 驱动的快速全文搜索

#### Git 版本控制

- **Git Worktree 管理**：创建、切换、删除、列表
- **版本控制面板**：变更文件列表、暂存/取消暂存
- **提交操作**：提交、推送、拉取
- **差异查看**：文件差异对比
- **提交历史**：提交日志查看
- **三栏合并工具**：合并冲突可视化处理
- **AI 生成提交信息**：调用 AI 自动生成 commit message
- **AI 生成分支名**：调用 AI 自动生成分支名称

#### 多 Agent 支持

- **Claude Code**：完整对话 + 编辑 + 终端 + 文件写入
- **Codex CLI**：完整对话 + 编辑 + 终端 + 文件写入
- **Gemini CLI**：对话功能
- **自定义 CLI Agent**：支持注册自定义 CLI 工具
- **会话持久化**：跨会话恢复对话上下文
- **Agent 分组**：会话分组管理

#### Claude 深度集成

- **IDE Bridge**：WebSocket 实时同步编辑器选区和光标
- **API Provider 管理**：可视化管理 `~/.claude/settings.json`
- **MCP 服务器管理**：可视化管理 `~/.claude.json`
- **Prompt 管理**：CLAUDE.md 项目指令管理
- **Hook 注入**：`~/.claude/hooks/` 钩子配置
- **插件管理**：Claude 插件安装/移除

#### AI 代码审查

- **流式代码审查**：实时流式输出审查结果

#### 应用基础设施

- **自动更新**：electron-updater + GitHub Release
- **跨平台构建**：macOS (DMG) / Windows (NSIS) / Linux (AppImage)
- **系统通知**：Electron 原生通知
- **窗口管理**：最大化/最小化/全屏
- **代理配置**：HTTP/HTTPS 代理支持
- **CLI 工具检测/安装**：检测并辅助安装 Agent CLI
- **应用检测**：检测系统已安装的 IDE/编辑器
- **远程共享 (Hapi)**：Cloudflare 隧道远程分享

#### 设置系统

- **8 个设置页面**：通用、外观、AI、编辑器、Agent、快捷键、集成、Hapi
- **悬浮设置窗口**：可拖拽的浮窗模式
- **Claude Provider 配置**：可视化 Claude API 配置
- **MCP 配置面板**：MCP 服务器管理界面
- **Prompt 编辑器**：CLAUDE.md 编辑界面
- **插件浏览器**：Claude 插件市场

#### 品牌和基础设施

- 从 EnsoAI 更名为灵枢 (LingShu)
- 更新应用 ID（`com.lingshu.app`）
- 更新 URL 协议和品牌资源
- 建立项目文档体系
