---
title: "灵枢 (LingShu) 实现状态"
sidebar_label: "灵枢 (LingShu) 实现状态"
---

# 灵枢 (LingShu) 实现状态

> 功能实现进度跟踪 | 最后更新：2026-02-02

---

## 总览

灵枢致力于打造一个无缝的多 Agent 协作编排平台，通过集成先进的 IDE 体验与智能化的工作流管理，提升开发者的生产力。

**核心定位**：多 Agent 协作编排平台

**核心模块**：
- **IDE Core** — 专业级编辑器体验 + Git Worktree 隔离
- **Zero Config** — 零配置启动，智能 API 预设系统
- **Workflow Engine** — 智能四阶段研发工作流
- **Quality Control** — 并行会话 + Ralph Loop 质量控制体系
- **Role System** — 预设 Agent 角色 + 可扩展 Skill 系统

**当前版本**：0.1.0
**总代码量**：~21,000 行 TypeScript
**当前阶段**：Phase 0（基础能力）完成 + Phase 1 规划中

---

## Phase 0：基础能力

> 状态：✅ 已完成

### IDE 核心体验

| 功能 | 状态 | 说明 |
|------|:----:|------|
| Monaco 代码编辑器 | ✅ | 本地 Worker、Shiki 语法增强、Ghostty 主题同步 |
| xterm.js 集成终端 | ✅ | WebGL 渲染、链接识别、macOS 快捷键 |
| 文件树浏览 | ✅ | 目录展开/收起、文件图标、编码检测 |
| 标签页管理 | ✅ | 拖拽排序、修改指示、未保存提醒 |
| 自动保存 | ✅ | 防抖自动保存机制 |
| 文件搜索 | ✅ | ripgrep 全文搜索 |

### Git 版本控制

| 功能 | 状态 | 说明 |
|------|:----:|------|
| Git Worktree 管理 | ✅ | 创建、切换、删除、列表 |
| 版本控制面板 | ✅ | 变更文件列表、暂存/取消暂存 |
| 提交操作 | ✅ | 提交、推送、拉取 |
| 差异查看 | ✅ | 文件差异对比 |
| 提交历史 | ✅ | 提交日志查看 |
| 三栏合并工具 | ✅ | 合并冲突可视化处理 |
| AI 生成提交信息 | ✅ | 调用 AI 自动生成 commit message |
| AI 生成分支名 | ✅ | 调用 AI 自动生成分支名称 |

### 多 Agent 支持

| 功能 | 状态 | 说明 |
|------|:----:|------|
| Claude Code 集成 | ✅ | 完整对话 + 编辑 + 终端 + 文件写入 |
| Codex CLI 集成 | ✅ | 完整对话 + 编辑 + 终端 + 文件写入 |
| Gemini CLI 集成 | ✅ | 对话功能 |
| 自定义 CLI Agent | ✅ | 支持注册自定义 CLI 工具 |
| Agent 会话持久化 | ✅ | 跨会话恢复对话上下文 |
| Agent 分组显示 | ✅ | 会话分组管理 |

### Claude 深度集成

| 功能 | 状态 | 说明 |
|------|:----:|------|
| IDE Bridge (WebSocket) | ✅ | 编辑器选区和光标实时同步 |
| API Provider 管理 | ✅ | ~/.claude/settings.json 配置 |
| MCP 服务器管理 | ✅ | ~/.claude.json 配置 |
| Prompt 管理 | ✅ | CLAUDE.md 文件管理 |
| Hook 注入 | ✅ | ~/.claude/hooks/ 配置 |
| 插件管理 | ✅ | Claude 插件安装/移除 |

### AI 代码审查

| 功能 | 状态 | 说明 |
|------|:----:|------|
| 流式代码审查 | ✅ | 实时流式输出审查结果 |

### 应用基础设施

| 功能 | 状态 | 说明 |
|------|:----:|------|
| 自动更新 | ✅ | electron-updater + GitHub Release |
| 跨平台构建 | ✅ | macOS (DMG) / Windows (NSIS) / Linux (AppImage) |
| 系统通知 | ✅ | Electron 原生通知 |
| 窗口管理 | ✅ | 最大化/最小化/全屏 |
| 代理配置 | ✅ | HTTP/HTTPS 代理支持 |
| CLI 工具检测 | ✅ | 检测 Claude/Codex/Gemini CLI 安装状态 |
| CLI 工具安装 | ✅ | 辅助安装 CLI 工具 |
| 应用检测 | ✅ | 检测系统安装的 IDE/编辑器 |
| Hapi 远程共享 | ✅ | Cloudflare 隧道远程共享 |

### 设置系统

| 功能 | 状态 | 说明 |
|------|:----:|------|
| 通用设置 | ✅ | 语言、主题等 |
| 外观设置 | ✅ | 配色方案、字体 |
| AI 设置 | ✅ | AI Provider 配置 |
| 编辑器设置 | ✅ | Monaco 编辑器配置 |
| Agent 设置 | ✅ | Agent 行为配置 |
| 快捷键设置 | ✅ | 自定义快捷键绑定 |
| 集成设置 | ✅ | 外部工具集成配置 |
| Hapi 设置 | ✅ | 远程共享配置 |

---

## Phase 1：零配置体验

> 状态：⏳ 规划中
> 详细设计：[Phase1零配置体验.md](../dev-plan/plans/phase1-zero-config)

### Provider 预设系统

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| Provider 预设数据结构 | ❌ | P0 | 定义 ProviderPreset 类型 |
| 内置 Claude Provider 预设 | ❌ | P0 | 302.AI、PackyCode、GLM、Kimi 等 |
| 内置 Codex Provider 预设 | ❌ | P0 | 302.AI、OpenAI 等 |
| 内置 Gemini Provider 预设 | ❌ | P1 | Google 官方 |
| PresetQuickSelect 组件 | ❌ | P0 | 快速选择预设 UI |
| 预设选择后自动填充表单 | ❌ | P0 | 选择预设 → 填充 Base URL |
| 写入原生配置文件 | ✅ | P0 | 已有 ClaudeProviderManager |

### MCP 服务预设

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| MCP 服务预设数据结构 | ❌ | P1 | 定义 McpServicePreset 类型 |
| 内置 MCP 服务预设 | ❌ | P1 | context7、exa、playwright 等 |
| MCP 服务快速添加 UI | ❌ | P1 | 一键启用推荐服务 |
| 各 Agent 独立 MCP 配置 | ❌ | P1 | Claude/Codex/Gemini 分开管理 |

### 配置管理

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| Codex CLI 配置支持 | ❌ | P1 | TOML 格式配置管理 |
| Gemini CLI 配置支持 | ❌ | P1 | JSON 格式配置管理 |
| 配置备份/恢复 | ✅ | P2 | 已有备份机制 |
| 多语言 UI 完善 | ❌ | P0 | 补充新增翻译键 |

---

## Phase 2：Agent 角色 & Skill 系统

> 状态：⏳ 规划中

### Agent 角色预设

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| AgentPreset 数据结构 | ❌ | P0 | 定义 Agent 预设类型 |
| 内置 Agent 角色 | ❌ | P0 | Oracle、Explore、Librarian、Artistry 等 |
| Agent 预设管理 UI | ❌ | P1 | 查看/编辑/创建预设 |
| 自定义 Agent 角色 | ❌ | P1 | 用户创建自己的预设 |
| Agent 能力定义 | ❌ | P1 | System Prompt、Tool 白名单、Model 选择 |

### Skill 技能系统

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| SkillDefinition 数据结构 | ❌ | P1 | 定义 Skill 类型 |
| Skill 加载器 | ❌ | P1 | 从 Markdown 文件加载 Skill |
| 内置 Skills | ❌ | P1 | git-master、playwright、frontend-ui-ux 等 |
| Skill 管理 UI | ❌ | P2 | 查看/启用/禁用 Skill |
| Skill 与 MCP 关联 | ❌ | P2 | Skill 可声明依赖的 MCP 服务 |
| 自定义 Skill | ❌ | P2 | 用户创建自己的 Skill |

### 智能路由

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| TaskCategory 数据结构 | ❌ | P2 | 定义任务类别 |
| 内置 Categories | ❌ | P2 | visual-engineering、quick、ultrabrain 等 |
| Category 自动路由 | ❌ | P2 | 根据任务类型选择模型 |
| Category Prompt 注入 | ❌ | P2 | 自动注入类别相关 Prompt |

---

## Phase 3：智能工作流引擎

> 状态：⏳ 规划中

### 四阶段标准工作流

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| WorkflowDefinition 数据结构 | ❌ | P0 | 定义工作流类型 |
| Evaluate 阶段 | ❌ | P0 | 需求评估 |
| Analyze 阶段 | ❌ | P0 | 项目分析 |
| Design 阶段 | ❌ | P0 | 方案设计 |
| Develop 阶段 | ❌ | P0 | 开发实施 |
| 需求评分系统 | ❌ | P1 | 10分制，&lt;7分追问 |
| 复杂度判定 | ❌ | P1 | 微调/轻量迭代/标准开发 |

### 方案包机制

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| SolutionPackage 数据结构 | ❌ | P1 | 定义方案包类型 |
| 方案包目录结构 | ❌ | P1 | YYYYMMDDHHMM_feature/ |
| proposal.md 模板 | ❌ | P1 | 变更提案文档 |
| tasks.md 模板 | ❌ | P1 | 任务清单文档 |
| 方案包归档 | ❌ | P2 | 完成后移动到 archive/ |

### 质量门禁体系

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| Ralph Loop 循环 | ❌ | P1 | 质量控制自动修正 |
| 阶段验收 | ❌ | P1 | 各阶段内部验收 |
| 闸门验收 | ❌ | P1 | 阶段间质量检查 |
| 流程验收 | ❌ | P2 | 整体流程验收 |
| EHRB 安全检测 | ❌ | P2 | 极高风险行为检测 |

---

## Phase 4：并行协作 & 可视化编排

> 状态：⏳ 规划中

### 并行会话管理

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| BackgroundTaskManager | ❌ | P0 | 后台任务管理器 |
| 任务并发控制 | ❌ | P1 | 限制同时运行的任务数 |
| 任务状态追踪 | ❌ | P1 | pending/running/completed/error |
| 任务结果通知 | ❌ | P1 | 完成时通知父会话 |
| 任务状态可视化 | ❌ | P2 | UI 显示所有后台任务 |

### 可视化编排器

| 功能 | 状态 | 优先级 | 说明 |
|------|:----:|:------:|------|
| 工作流设计器 | ❌ | P0 | 拖拽式节点编排 |
| 节点类型定义 | ❌ | P1 | Agent/Skill/条件/循环等 |
| 工作流保存/加载 | ❌ | P1 | 持久化工作流定义 |
| 工作流模板 | ❌ | P2 | 预设工作流模板 |
| 实时进度可视化 | ❌ | P2 | 执行时高亮当前节点 |

---

## 已知技术债

| 编号 | 描述 | 优先级 | 影响 |
|------|------|:------:|------|
| TD-01 | settings store 文件过大（45k） | P2 | 可拆分为子模块提升可维护性 |
| TD-02 | useXterm hook 过大（27k） | P2 | 可拆分为多个专注 hook |

---

## 进度统计

| 阶段 | 总功能数 | 已完成 | 进行中 | 未开始 | 完成率 |
|------|---------|--------|--------|--------|--------|
| Phase 0（基础） | 35+ | 35+ | 0 | 0 | 100% |
| Phase 1（零配置） | 15 | 2 | 0 | 13 | 13% |
| Phase 2（角色 & Skill） | 16 | 0 | 0 | 16 | 0% |
| Phase 3（工作流） | 17 | 0 | 0 | 17 | 0% |
| Phase 4（并行 & 可视化） | 10 | 0 | 0 | 10 | 0% |

---

*本文档跟踪灵枢项目的功能实现进度，随开发推进持续更新。*