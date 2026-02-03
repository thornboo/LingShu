---
title: "Phase 4：可视化编排实现计划"
sidebar_label: "Phase 4：可视化编排实现计划"
---

# Phase 4：可视化编排实现计划

> 创建时间：2026-02-02
> 执行者：Codex
> 审查者：Claude

---

## 〇、设计目标

实现多 Agent 的并行协作与可视化编排，将复杂的后台任务状态透明化，并提供低代码的工作流定制能力。

**核心模块**：
1. **后台任务管理**：Background Task Manager
2. **并行会话**：支持多个 Agent 同时运行
3. **可视化编排**：拖拽式工作流设计器

---

## 一、并行协作架构

### 1.1 Background Task Manager

灵枢需要一个统一的后台任务管理器来调度所有并行任务。

**职责**：
- **资源分配**：分配 PTY 进程、AI 上下文窗口
- **生命周期**：启动、暂停、恢复、终止任务
- **并发控制**：限制同时运行的任务数（防止 API Rate Limit）

### 1.2 任务状态机

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Running: 调度
    Running --> Paused: 用户暂停
    Paused --> Running: 用户恢复
    Running --> Completed: 任务完成
    Running --> Failed: 发生错误
    Failed --> [*]
    Completed --> [*]
```

---

## 二、功能清单

| 编号 | 功能 | 优先级 | 状态 |
|------|------|:------:|------|
| P4.1 | Background Task Manager | P0 | 🔲 待开发 |
| P4.2 | 任务并发控制 | P1 | 🔲 待开发 |
| P4.3 | 任务状态追踪 | P1 | 🔲 待开发 |
| P4.4 | 工作流设计器 | P0 | 🔲 待开发 |
| P4.5 | 节点类型定义 | P1 | 🔲 待开发 |
| P4.6 | 工作流保存/加载 | P1 | 🔲 待开发 |
| P4.7 | 工作流模板 | P2 | 🔲 待开发 |
| P4.8 | 实时进度可视化 | P2 | 🔲 待开发 |

---

## 三、Background Task Manager

### 3.1 功能描述

管理后台运行的 Agent 任务，支持并发控制和状态追踪。

### 3.2 数据结构

```typescript
// 文件：src/shared/types/background.ts

/**
 * 后台任务
 */
export interface BackgroundTask {
  id: string;
  sessionId: string;
  parentSessionId: string;
  
  // 任务信息
  description: string;
  agent: string;
  category?: string;
  
  // 状态
  status: 'pending' | 'running' | 'completed' | 'cancelled' | 'error';
  
  // 时间
  queuedAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  
  // 进度
  progress?: {
    toolCalls: number;
    lastTool?: string;
    lastUpdate: Date;
  };
  
  // 结果
  result?: unknown;
  error?: string;
}

/**
 * 任务管理器配置
 */
export interface TaskManagerConfig {
  // 并发控制
  maxConcurrent: number;           // 默认 3
  maxConcurrentPerProvider?: number;
  maxConcurrentPerModel?: number;
  
  // 超时
  taskTimeout: number;             // 默认 300000 (5分钟)
  
  // 队列
  queueSize: number;               // 默认 100
}
```

### 3.3 并发控制

```typescript
interface ConcurrencyControl {
  // 全局并发
  global: {
    max: number;
    current: number;
  };
  
  // 按 Provider 并发
  byProvider: Map<string, {
    max: number;
    current: number;
  }>;
  
  // 按 Model 并发
  byModel: Map<string, {
    max: number;
    current: number;
  }>;
}
```

### 3.4 任务队列

```
┌─────────────────────────────────────────────────────────────┐
│                      任务队列                                │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  待执行队列 (Pending)                                        │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                           │
│  │ T5  │ │ T6  │ │ T7  │ │ T8  │ → 等待执行                 │
│  └─────┘ └─────┘ └─────┘ └─────┘                           │
│                                                              │
│  执行中 (Running)                                            │
│  ┌─────┐ ┌─────┐ ┌─────┐                                   │
│  │ T1  │ │ T2  │ │ T3  │ → 并发执行（max=3）                │
│  └─────┘ └─────┘ └─────┘                                   │
│                                                              │
│  已完成 (Completed)                                          │
│  ┌─────┐                                                    │
│  │ T4  │ → 结果可查询                                       │
│  └─────┘                                                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 四、工作流设计器

### 4.1 技术选型

使用 **React Flow** 作为节点编排库：
- 成熟稳定，社区活跃
- 支持自定义节点和边
- 内置缩放、拖拽、选择等交互
- TypeScript 支持良好

### 4.2 节点类型

| 节点类型 | 图标 | 说明 |
|----------|------|------|
| **Agent** | 🤖 | 执行 Agent 任务 |
| **Skill** | 🎯 | 加载特定 Skill |
| **Condition** | ❓ | 条件分支 |
| **Loop** | 🔄 | 循环执行 |
| **Parallel** | ⚡ | 并行执行 |
| **Input** | 📥 | 用户输入 |
| **Output** | 📤 | 输出结果 |

### 4.3 节点数据结构

```typescript
// 文件：src/shared/types/workflow-node.ts

/**
 * 工作流节点
 */
export interface WorkflowNode {
  id: string;
  type: NodeType;
  position: { x: number; y: number };
  data: NodeData;
}

export type NodeType = 
  | 'agent' 
  | 'skill' 
  | 'condition' 
  | 'loop' 
  | 'parallel' 
  | 'input' 
  | 'output';

/**
 * 节点数据
 */
export interface NodeData {
  label: string;
  description?: string;
  
  // Agent 节点
  agent?: {
    preset: string;        // Agent 预设 ID
    category?: string;     // 任务类别
    model?: string;        // 指定模型
  };
  
  // Skill 节点
  skill?: {
    name: string;          // Skill 名称
    params?: Record<string, unknown>;
  };
  
  // Condition 节点
  condition?: {
    expression: string;    // 条件表达式
    trueLabel?: string;
    falseLabel?: string;
  };
  
  // Loop 节点
  loop?: {
    maxIterations: number;
    condition?: string;    // 退出条件
  };
  
  // Parallel 节点
  parallel?: {
    maxConcurrent: number;
  };
}

/**
 * 工作流边（连接）
 */
export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;   // 用于条件分支
  targetHandle?: string;
  label?: string;
}
```

### 4.4 工作流定义

```typescript
/**
 * 可视化工作流定义
 */
export interface VisualWorkflow {
  id: string;
  name: string;
  description?: string;
  
  // 节点和边
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  
  // 元数据
  createdAt: Date;
  updatedAt: Date;
  author?: string;
  tags?: string[];
  
  // 配置
  config?: {
    defaultAgent?: string;
    timeout?: number;
  };
}
```

### 4.5 设计器 UI

```
┌─────────────────────────────────────────────────────────────┐
│  工作流设计器                                    [保存] [运行] │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────┐ ┌─────────────────────────────────────────────┐ │
│ │ 节点库  │ │                                             │ │
│ │         │ │                                             │ │
│ │ 🤖 Agent│ │     ┌─────┐      ┌─────┐      ┌─────┐      │ │
│ │ 🎯 Skill│ │     │Input│ ──→  │Agent│ ──→  │Output│     │ │
│ │ ❓ 条件 │ │     └─────┘      └─────┘      └─────┘      │ │
│ │ 🔄 循环 │ │                                             │ │
│ │ ⚡ 并行 │ │                                             │ │
│ │ 📥 输入 │ │                                             │ │
│ │ 📤 输出 │ │                                             │ │
│ │         │ │                                             │ │
│ └─────────┘ └─────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ 属性面板：[选中节点的配置]                                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 五、实时进度可视化

### 5.1 状态显示

| 状态 | 颜色 | 动画 |
|------|------|------|
| 待执行 | 灰色 | 无 |
| 执行中 | 蓝色 | 脉冲 |
| 已完成 | 绿色 | 无 |
| 失败 | 红色 | 无 |
| 跳过 | 黄色 | 无 |

### 5.2 进度追踪

```typescript
interface NodeExecutionState {
  nodeId: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  startTime?: Date;
  endTime?: Date;
  progress?: {
    current: number;
    total: number;
    message?: string;
  };
  output?: unknown;
  error?: string;
}

interface WorkflowExecutionState {
  workflowId: string;
  status: 'idle' | 'running' | 'completed' | 'failed' | 'cancelled';
  nodes: Map<string, NodeExecutionState>;
  currentNode?: string;
  startTime?: Date;
  endTime?: Date;
}
```

### 5.3 实时更新

```typescript
// 使用 Zustand 管理执行状态
interface WorkflowExecutionStore {
  // 状态
  execution: WorkflowExecutionState | null;
  
  // 操作
  startExecution: (workflowId: string) => void;
  updateNodeStatus: (nodeId: string, status: NodeExecutionState) => void;
  completeExecution: () => void;
  cancelExecution: () => void;
  
  // 订阅
  subscribeToNode: (nodeId: string, callback: (state: NodeExecutionState) => void) => () => void;
}
```

---

## 六、工作流模板

### 6.1 内置模板

| 模板名称 | 描述 | 节点数 |
|----------|------|--------|
| 简单任务 | 单 Agent 执行 | 3 |
| 代码审查 | 分析 → 审查 → 报告 | 5 |
| 功能开发 | 四阶段工作流 | 7 |
| 并行研究 | 多 Agent 并行搜索 | 6 |

### 6.2 模板结构

```typescript
interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  category: 'basic' | 'development' | 'research' | 'custom';
  
  // 模板内容
  workflow: VisualWorkflow;
  
  // 元数据
  author: string;
  version: string;
  tags: string[];
  
  // 使用统计
  usageCount?: number;
  rating?: number;
}
```

### 6.3 模板市场（未来）

```
┌─────────────────────────────────────────────────────────────┐
│  模板市场                                         [上传模板] │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ 简单任务    │  │ 代码审查    │  │ 功能开发    │          │
│  │ ⭐⭐⭐⭐⭐   │  │ ⭐⭐⭐⭐     │  │ ⭐⭐⭐⭐⭐   │          │
│  │ 使用: 1.2k  │  │ 使用: 856   │  │ 使用: 2.3k  │          │
│  │ [使用]      │  │ [使用]      │  │ [使用]      │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 七、数据结构定义

### 7.1 完整类型定义

```typescript
// 文件：src/shared/types/visual-workflow.ts

// 导出所有类型
export * from './background';
export * from './workflow-node';

/**
 * 工作流执行器
 */
export interface WorkflowExecutor {
  // 执行工作流
  execute(workflow: VisualWorkflow, input?: unknown): Promise<WorkflowExecutionResult>;
  
  // 暂停/恢复
  pause(): void;
  resume(): void;
  
  // 取消
  cancel(): void;
  
  // 状态
  getState(): WorkflowExecutionState;
}

/**
 * 执行结果
 */
export interface WorkflowExecutionResult {
  success: boolean;
  output?: unknown;
  error?: string;
  duration: number;
  nodeResults: Map<string, NodeExecutionResult>;
}

export interface NodeExecutionResult {
  nodeId: string;
  success: boolean;
  output?: unknown;
  error?: string;
  duration: number;
}
```

---

## 八、实现顺序

| Step | 任务 | 时间 |
|------|------|------|
| 1 | 类型定义 | 30 分钟 |
| 2 | Background Task Manager | 90 分钟 |
| 3 | 任务并发控制 | 60 分钟 |
| 4 | 任务状态追踪 | 45 分钟 |
| 5 | 安装 React Flow | 15 分钟 |
| 6 | 自定义节点组件 | 90 分钟 |
| 7 | 工作流设计器 UI | 120 分钟 |
| 8 | 节点属性面板 | 60 分钟 |
| 9 | 工作流保存/加载 | 45 分钟 |
| 10 | 工作流执行器 | 90 分钟 |
| 11 | 实时状态可视化 | 60 分钟 |
| 12 | 内置模板 | 30 分钟 |

---

## 九、文件变更清单

### 新建文件

| 文件路径 | 说明 |
|---------|------|
| `src/shared/types/background.ts` | 后台任务类型 |
| `src/shared/types/workflow-node.ts` | 工作流节点类型 |
| `src/shared/types/visual-workflow.ts` | 可视化工作流类型 |
| `src/main/services/background/TaskManager.ts` | 任务管理器 |
| `src/main/services/background/ConcurrencyControl.ts` | 并发控制 |
| `src/main/services/workflow/VisualWorkflowExecutor.ts` | 工作流执行器 |
| `src/main/ipc/background.ts` | 后台任务 IPC |
| `src/renderer/components/workflow-designer/WorkflowDesigner.tsx` | 设计器主组件 |
| `src/renderer/components/workflow-designer/NodeLibrary.tsx` | 节点库 |
| `src/renderer/components/workflow-designer/PropertyPanel.tsx` | 属性面板 |
| `src/renderer/components/workflow-designer/nodes/AgentNode.tsx` | Agent 节点 |
| `src/renderer/components/workflow-designer/nodes/SkillNode.tsx` | Skill 节点 |
| `src/renderer/components/workflow-designer/nodes/ConditionNode.tsx` | 条件节点 |
| `src/renderer/stores/workflow-designer.ts` | 设计器 Store |
| `src/renderer/stores/workflow-execution.ts` | 执行状态 Store |

### 修改文件

| 文件路径 | 变更说明 |
|---------|---------|
| `package.json` | 添加 reactflow 依赖 |
| `src/shared/types/index.ts` | 导出新类型 |
| `src/shared/types/ipc.ts` | 添加后台任务 IPC 通道 |
| `src/main/ipc/index.ts` | 注册后台任务 IPC |

### 依赖安装

```bash
pnpm add reactflow
pnpm add -D @types/reactflow
```

---

## 十、验收标准

### 功能验收

- [ ] Background Task Manager 正确管理任务
- [ ] 并发控制生效
- [ ] 任务状态实时更新
- [ ] 工作流设计器可拖拽节点
- [ ] 节点可连接
- [ ] 工作流可保存/加载
- [ ] 工作流可执行
- [ ] 执行状态实时可视化
- [ ] 内置模板可用

### UI 验收

- [ ] 设计器响应流畅
- [ ] 节点样式美观
- [ ] 状态颜色清晰
- [ ] 属性面板易用

### 代码质量

- [ ] 通过 `pnpm lint` 检查
- [ ] 通过 `pnpm typecheck` 检查
- [ ] 代码注释使用英文

---

## 十一、注意事项

1. **性能优化**：大量节点时需要虚拟化渲染
2. **状态同步**：设计器状态和执行状态需要分离
3. **错误处理**：节点执行失败需要优雅处理
4. **撤销/重做**：设计器需要支持撤销/重做操作
5. **键盘快捷键**：支持常用快捷键（删除、复制、粘贴等）

---

*本计划由 Claude 编写，供 Codex 执行，完成后由 Claude 审查。*
