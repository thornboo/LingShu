---
title: "灵枢 (LingShu) 集成蓝图"
sidebar_label: "灵枢 (LingShu) 集成蓝图"
---

# 灵枢 (LingShu) 集成蓝图

> 系统集成架构设计 | 最后更新：2026-02-02

## 一、设计理念

灵枢不是简单的功能堆砌，而是一个有机的整体。我们采用 **"Core + Plugins"** 的微内核架构，将 IDE 基础能力作为内核，将各种高级能力（如工作流、质量控制）作为可插拔的模块集成进来。

### 核心原则

1. **统一数据源 (Single Source of Truth)**
   - 配置数据：以灵枢的 `settings.json` 为准，向下同步到各 CLI。
   - 状态数据：以 Git 仓库状态为准，Agent 状态附着于 Worktree。

2. **分层解耦**
   - **UI 层**：负责交互和可视化。
   - **服务层**：负责业务逻辑和状态管理。
   - **执行层**：负责调用底层 CLI 工具。

3. **渐进式增强**
   - 用户可以只用基础 IDE 功能。
   - 也可以开启工作流引擎，使用高级功能。

## 二、架构全景图

### 2.1 模块依赖关系

```mermaid
graph TD
    subgraph "UI Layer (Renderer)"
        AgentPanel[Agent 面板]
        WorkflowDesigner[工作流编排器]
        Settings[设置中心]
    end

    subgraph "Service Layer (Main)"
        Orchestrator[编排引擎]
        ConfigManager[配置管理器]
        QualityGate[质量门禁]
    end

    subgraph "Infrastructure (Core)"
        Worktree[Worktree 管理]
        Terminal[终端服务]
        FileSys[文件系统]
    end

    AgentPanel --> Orchestrator
    WorkflowDesigner --> Orchestrator
    Settings --> ConfigManager

    Orchestrator --> QualityGate
    Orchestrator --> Worktree
    ConfigManager --> FileSys
```

### 2.2 详细集成方案

| 模块 | 集成方式 | 数据流向 |
|------|----------|----------|
| **配置引擎** | 直接文件读写 | UI -> `ConfigManager` -> `~/.claude/settings.json` |
| **工作流引擎** | 状态机驱动 | Agent -> `WorkflowEngine` -> `tasks.md` |
| **质量门禁** | Hook 拦截 | Pre-commit -> `RalphLoop` -> Lint/Test |
| **并行协作** | 进程池管理 | `BackgroundTaskManager` -> `node-pty` 池 |

## 三、各阶段集成详情

### Phase 1: 零配置体验集成

**目标**：降低用户准入门槛。

**实现逻辑**：
1. **预设加载**：启动时加载 `src/shared/data/provider-presets.ts`。
2. **状态检测**：检测用户是否已安装 CLI 工具。
3. **自动配置**：根据用户选择，自动写入 CLI 配置文件。

### Phase 2: 角色与技能集成

**目标**：提升 Agent 专业度。

**实现逻辑**：
1. **角色定义**：在 `src/shared/data/roles.json` 定义角色 Prompt。
2. **技能加载**：扫描 `.lingshu/skills/*.md` 加载自定义技能。
3. **动态注入**：在 Agent 会话启动时，根据角色注入 System Prompt。

### Phase 3: 工作流引擎集成

**目标**：规范化研发流程。

**实现逻辑**：
1. **方案包管理**：在 `.lingshu/packages/` 下创建任务目录。
2. **状态流转**：通过 `WorkflowService` 维护当前阶段状态。
3. **文件生成**：自动生成和更新 `proposal.md` 和 `tasks.md`。

### Phase 4: 并行协作集成

**目标**：提升开发效率。

**实现逻辑**：
1. **资源调度**：`BackgroundTaskManager` 负责分配计算资源。
2. **状态同步**：通过 IPC 将后台任务状态实时推送到前端。
3. **可视化**：在前端渲染任务进度条和状态指示灯。

## 四、数据流设计

### 4.1 配置数据流

```
[用户设置 UI] 
    ↓ (IPC)
[ConfigService]
    ↓ (Write)
[CLI Config Files] (~/.claude/settings.json)
    ↓ (Watch)
[FileWatcher]
    ↓ (Notify)
[UI Update]
```

### 4.2 任务数据流

```
[用户输入需求]
    ↓
[Orchestrator] -> 创建方案包
    ↓
[Evaluate Agent] -> 生成需求文档
    ↓
[Design Agent] -> 生成 proposal.md
    ↓
[Develop Agent] -> 执行代码修改
    ↓
[Git] -> 提交变更
```

## 五、总结

通过这种分层解耦的架构设计，灵枢能够灵活地集成各种高级能力，同时保持核心的轻量和稳定。