---
title: "LingShu Integration Blueprint"
sidebar_label: "LingShu Integration Blueprint"
---

# LingShu Integration Blueprint

> System Integration Architecture Design | Last Updated: 2026-02-02

## 1. Design Philosophy

LingShu is not a simple feature stack, but an organic whole. We adopt a **"Core + Plugins"** microkernel architecture, treating IDE foundational capabilities as the kernel and integrating various advanced capabilities (such as workflow, quality control) as pluggable modules.

### Core Principles

1. **Single Source of Truth**
   - Configuration Data: Based on LingShu's `settings.json`, synchronized down to each CLI.
   - State Data: Based on Git repository state, Agent state is attached to Worktree.

2. **Layered Decoupling**
   - **UI Layer**: Responsible for interaction and visualization.
   - **Service Layer**: Responsible for business logic and state management.
   - **Execution Layer**: Responsible for invoking underlying CLI tools.

3. **Progressive Enhancement**
   - Users can use only basic IDE features.
   - Or enable the workflow engine to use advanced features.

## 2. Architecture Overview

### 2.1 Module Dependencies

```mermaid
graph TD
    subgraph "UI Layer (Renderer)"
        AgentPanel[Agent Panel]
        WorkflowDesigner[Workflow Designer]
        Settings[Settings Center]
    end

    subgraph "Service Layer (Main)"
        Orchestrator[Orchestration Engine]
        ConfigManager[Config Manager]
        QualityGate[Quality Gate]
    end

    subgraph "Infrastructure (Core)"
        Worktree[Worktree Management]
        Terminal[Terminal Service]
        FileSys[File System]
    end

    AgentPanel --> Orchestrator
    WorkflowDesigner --> Orchestrator
    Settings --> ConfigManager

    Orchestrator --> QualityGate
    Orchestrator --> Worktree
    ConfigManager --> FileSys
```

### 2.2 Detailed Integration Scheme

| Module | Integration Method | Data Flow |
|--------|-------------------|-----------|
| **Config Engine** | Direct file read/write | UI -> `ConfigManager` -> `~/.claude/settings.json` |
| **Workflow Engine** | State machine driven | Agent -> `WorkflowEngine` -> `tasks.md` |
| **Quality Gate** | Hook interception | Pre-commit -> `RalphLoop` -> Lint/Test |
| **Parallel Collaboration** | Process pool management | `BackgroundTaskManager` -> `node-pty` pool |

## 3. Phase Integration Details

### Phase 1: Zero-Config Experience Integration

**Goal**: Lower user entry barrier.

**Implementation Logic**:
1. **Preset Loading**: Load `src/shared/data/provider-presets.ts` at startup.
2. **Status Detection**: Detect if user has installed CLI tools.
3. **Auto Configuration**: Automatically write to CLI configuration files based on user selection.

### Phase 2: Role and Skill Integration

**Goal**: Improve Agent expertise.

**Implementation Logic**:
1. **Role Definition**: Define role Prompts in `src/shared/data/roles.json`.
2. **Skill Loading**: Scan `.lingshu/skills/*.md` to load custom skills.
3. **Dynamic Injection**: Inject System Prompt based on role when Agent session starts.

### Phase 3: Workflow Engine Integration

**Goal**: Standardize development process.

**Implementation Logic**:
1. **Solution Package Management**: Create task directories under `.lingshu/packages/`.
2. **State Transition**: Maintain current phase state through `WorkflowService`.
3. **File Generation**: Automatically generate and update `proposal.md` and `tasks.md`.

### Phase 4: Parallel Collaboration Integration

**Goal**: Improve development efficiency.

**Implementation Logic**:
1. **Resource Scheduling**: `BackgroundTaskManager` is responsible for allocating computing resources.
2. **State Synchronization**: Push background task states to frontend in real-time through IPC.
3. **Visualization**: Render task progress bars and status indicators on the frontend.

## 4. Data Flow Design

### 4.1 Configuration Data Flow

```
[User Settings UI]
    ↓ (IPC)
[ConfigService]
    ↓ (Write)
[CLI Config Files] (~/.claude/settings.json)
    ↓ (Watch)
[FileWatcher]
    ↓ (Notify)
[UI Update]
```

### 4.2 Task Data Flow

```
[User Input Requirements]
    ↓
[Orchestrator] -> Create Solution Package
    ↓
[Evaluate Agent] -> Generate Requirements Document
    ↓
[Design Agent] -> Generate proposal.md
    ↓
[Develop Agent] -> Execute Code Changes
    ↓
[Git] -> Commit Changes
```

## 5. Summary

Through this layered decoupling architecture design, LingShu can flexibly integrate various advanced capabilities while maintaining a lightweight and stable core.
