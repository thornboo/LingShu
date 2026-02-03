---
title: "Phase 4: Visual Orchestration Implementation Plan"
sidebar_label: "Phase 4: Visual Orchestration Implementation Plan"
---

# Phase 4: Visual Orchestration Implementation Plan

> Created: 2026-02-02
> Executor: Codex
> Reviewer: Claude

---

## 0. Design Goals

Implement multi-Agent parallel collaboration and visual orchestration, making complex background task states transparent, and providing low-code workflow customization capabilities.

**Core Modules**:
1. **Background Task Management**: Background Task Manager
2. **Parallel Sessions**: Support multiple Agents running simultaneously
3. **Visual Orchestration**: Drag-and-drop workflow designer

---

## 1. Parallel Collaboration Architecture

### 1.1 Background Task Manager

LingShu needs a unified background task manager to schedule all parallel tasks.

**Responsibilities**:
- **Resource Allocation**: Allocate PTY processes, AI context windows
- **Lifecycle**: Start, pause, resume, terminate tasks
- **Concurrency Control**: Limit number of simultaneous tasks (prevent API Rate Limit)

### 1.2 Task State Machine

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Running: Schedule
    Running --> Paused: User Pause
    Paused --> Running: User Resume
    Running --> Completed: Task Complete
    Running --> Failed: Error Occurred
    Failed --> [*]
    Completed --> [*]
```

---

## 2. Feature List

| ID | Feature | Priority | Status |
|----|---------|:--------:|--------|
| P4.1 | Background Task Manager | P0 | To Do |
| P4.2 | Task Concurrency Control | P1 | To Do |
| P4.3 | Task Status Tracking | P1 | To Do |
| P4.4 | Workflow Designer | P0 | To Do |
| P4.5 | Node Type Definition | P1 | To Do |
| P4.6 | Workflow Save/Load | P1 | To Do |
| P4.7 | Workflow Templates | P2 | To Do |
| P4.8 | Real-time Progress Visualization | P2 | To Do |

---

## 3. Background Task Manager

### 3.1 Feature Description

Manage background running Agent tasks, supporting concurrency control and status tracking.

### 3.2 Data Structure

```typescript
// File: src/shared/types/background.ts

/**
 * Background Task
 */
export interface BackgroundTask {
  id: string;
  sessionId: string;
  parentSessionId: string;

  // Task information
  description: string;
  agent: string;
  category?: string;

  // Status
  status: 'pending' | 'running' | 'completed' | 'cancelled' | 'error';

  // Time
  queuedAt: Date;
  startedAt?: Date;
  completedAt?: Date;

  // Progress
  progress?: {
    toolCalls: number;
    lastTool?: string;
    lastUpdate: Date;
  };

  // Result
  result?: unknown;
  error?: string;
}

/**
 * Task Manager Configuration
 */
export interface TaskManagerConfig {
  // Concurrency control
  maxConcurrent: number;           // Default 3
  maxConcurrentPerProvider?: number;
  maxConcurrentPerModel?: number;

  // Timeout
  taskTimeout: number;             // Default 300000 (5 minutes)

  // Queue
  queueSize: number;               // Default 100
}
```

### 3.3 Concurrency Control

```typescript
interface ConcurrencyControl {
  // Global concurrency
  global: {
    max: number;
    current: number;
  };

  // By Provider concurrency
  byProvider: Map<string, {
    max: number;
    current: number;
  }>;

  // By Model concurrency
  byModel: Map<string, {
    max: number;
    current: number;
  }>;
}
```

### 3.4 Task Queue

```
┌─────────────────────────────────────────────────────────────┐
│                      Task Queue                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Pending Queue                                               │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                           │
│  │ T5  │ │ T6  │ │ T7  │ │ T8  │ → Waiting                 │
│  └─────┘ └─────┘ └─────┘ └─────┘                           │
│                                                              │
│  Running                                                     │
│  ┌─────┐ ┌─────┐ ┌─────┐                                   │
│  │ T1  │ │ T2  │ │ T3  │ → Concurrent (max=3)              │
│  └─────┘ └─────┘ └─────┘                                   │
│                                                              │
│  Completed                                                   │
│  ┌─────┐                                                    │
│  │ T4  │ → Results queryable                               │
│  └─────┘                                                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Workflow Designer

### 4.1 Technology Selection

Using **React Flow** as the node orchestration library:
- Mature and stable, active community
- Supports custom nodes and edges
- Built-in zoom, drag, selection interactions
- Good TypeScript support

### 4.2 Node Types

| Node Type | Icon | Description |
|-----------|------|-------------|
| **Agent** | Agent | Execute Agent task |
| **Skill** | Skill | Load specific Skill |
| **Condition** | Condition | Conditional branch |
| **Loop** | Loop | Loop execution |
| **Parallel** | Parallel | Parallel execution |
| **Input** | Input | User input |
| **Output** | Output | Output result |

### 4.3 Node Data Structure

```typescript
// File: src/shared/types/workflow-node.ts

/**
 * Workflow Node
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
 * Node Data
 */
export interface NodeData {
  label: string;
  description?: string;

  // Agent node
  agent?: {
    preset: string;        // Agent preset ID
    category?: string;     // Task category
    model?: string;        // Specified model
  };

  // Skill node
  skill?: {
    name: string;          // Skill name
    params?: Record<string, unknown>;
  };

  // Condition node
  condition?: {
    expression: string;    // Condition expression
    trueLabel?: string;
    falseLabel?: string;
  };

  // Loop node
  loop?: {
    maxIterations: number;
    condition?: string;    // Exit condition
  };

  // Parallel node
  parallel?: {
    maxConcurrent: number;
  };
}

/**
 * Workflow Edge (Connection)
 */
export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;   // For conditional branches
  targetHandle?: string;
  label?: string;
}
```

### 4.4 Workflow Definition

```typescript
/**
 * Visual Workflow Definition
 */
export interface VisualWorkflow {
  id: string;
  name: string;
  description?: string;

  // Nodes and edges
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];

  // Metadata
  createdAt: Date;
  updatedAt: Date;
  author?: string;
  tags?: string[];

  // Configuration
  config?: {
    defaultAgent?: string;
    timeout?: number;
  };
}
```

### 4.5 Designer UI

```
┌─────────────────────────────────────────────────────────────┐
│  Workflow Designer                               [Save] [Run] │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────┐ ┌─────────────────────────────────────────────┐ │
│ │ Node    │ │                                             │ │
│ │ Library │ │                                             │ │
│ │         │ │     ┌─────┐      ┌─────┐      ┌─────┐      │ │
│ │ Agent   │ │     │Input│ ──→  │Agent│ ──→  │Output│     │ │
│ │ Skill   │ │     └─────┘      └─────┘      └─────┘      │ │
│ │ Cond.   │ │                                             │ │
│ │ Loop    │ │                                             │ │
│ │ Parallel│ │                                             │ │
│ │ Input   │ │                                             │ │
│ │ Output  │ │                                             │ │
│ │         │ │                                             │ │
│ └─────────┘ └─────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│ Property Panel: [Selected node configuration]                │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Real-time Progress Visualization

### 5.1 Status Display

| Status | Color | Animation |
|--------|-------|-----------|
| Pending | Gray | None |
| Running | Blue | Pulse |
| Completed | Green | None |
| Failed | Red | None |
| Skipped | Yellow | None |

### 5.2 Progress Tracking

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

### 5.3 Real-time Updates

```typescript
// Using Zustand to manage execution state
interface WorkflowExecutionStore {
  // State
  execution: WorkflowExecutionState | null;

  // Actions
  startExecution: (workflowId: string) => void;
  updateNodeStatus: (nodeId: string, status: NodeExecutionState) => void;
  completeExecution: () => void;
  cancelExecution: () => void;

  // Subscribe
  subscribeToNode: (nodeId: string, callback: (state: NodeExecutionState) => void) => () => void;
}
```

---

## 6. Workflow Templates

### 6.1 Built-in Templates

| Template Name | Description | Node Count |
|---------------|-------------|------------|
| Simple Task | Single Agent execution | 3 |
| Code Review | Analyze → Review → Report | 5 |
| Feature Development | Four-phase workflow | 7 |
| Parallel Research | Multi-Agent parallel search | 6 |

### 6.2 Template Structure

```typescript
interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  category: 'basic' | 'development' | 'research' | 'custom';

  // Template content
  workflow: VisualWorkflow;

  // Metadata
  author: string;
  version: string;
  tags: string[];

  // Usage statistics
  usageCount?: number;
  rating?: number;
}
```

### 6.3 Template Marketplace (Future)

```
┌─────────────────────────────────────────────────────────────┐
│  Template Marketplace                        [Upload Template] │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │ Simple Task │  │ Code Review │  │ Feature Dev │          │
│  │ ★★★★★       │  │ ★★★★        │  │ ★★★★★       │          │
│  │ Uses: 1.2k  │  │ Uses: 856   │  │ Uses: 2.3k  │          │
│  │ [Use]       │  │ [Use]       │  │ [Use]       │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 7. Data Structure Definitions

### 7.1 Complete Type Definitions

```typescript
// File: src/shared/types/visual-workflow.ts

// Export all types
export * from './background';
export * from './workflow-node';

/**
 * Workflow Executor
 */
export interface WorkflowExecutor {
  // Execute workflow
  execute(workflow: VisualWorkflow, input?: unknown): Promise<WorkflowExecutionResult>;

  // Pause/Resume
  pause(): void;
  resume(): void;

  // Cancel
  cancel(): void;

  // State
  getState(): WorkflowExecutionState;
}

/**
 * Execution Result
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

## 8. Implementation Order

| Step | Task | Time |
|------|------|------|
| 1 | Type definitions | 30 min |
| 2 | Background Task Manager | 90 min |
| 3 | Task concurrency control | 60 min |
| 4 | Task status tracking | 45 min |
| 5 | Install React Flow | 15 min |
| 6 | Custom node components | 90 min |
| 7 | Workflow designer UI | 120 min |
| 8 | Node property panel | 60 min |
| 9 | Workflow save/load | 45 min |
| 10 | Workflow executor | 90 min |
| 11 | Real-time status visualization | 60 min |
| 12 | Built-in templates | 30 min |

---

## 9. File Change List

### New Files

| File Path | Description |
|-----------|-------------|
| `src/shared/types/background.ts` | Background task types |
| `src/shared/types/workflow-node.ts` | Workflow node types |
| `src/shared/types/visual-workflow.ts` | Visual workflow types |
| `src/main/services/background/TaskManager.ts` | Task manager |
| `src/main/services/background/ConcurrencyControl.ts` | Concurrency control |
| `src/main/services/workflow/VisualWorkflowExecutor.ts` | Workflow executor |
| `src/main/ipc/background.ts` | Background task IPC |
| `src/renderer/components/workflow-designer/WorkflowDesigner.tsx` | Designer main component |
| `src/renderer/components/workflow-designer/NodeLibrary.tsx` | Node library |
| `src/renderer/components/workflow-designer/PropertyPanel.tsx` | Property panel |
| `src/renderer/components/workflow-designer/nodes/AgentNode.tsx` | Agent node |
| `src/renderer/components/workflow-designer/nodes/SkillNode.tsx` | Skill node |
| `src/renderer/components/workflow-designer/nodes/ConditionNode.tsx` | Condition node |
| `src/renderer/stores/workflow-designer.ts` | Designer Store |
| `src/renderer/stores/workflow-execution.ts` | Execution state Store |

### Modified Files

| File Path | Change Description |
|-----------|-------------------|
| `package.json` | Add reactflow dependency |
| `src/shared/types/index.ts` | Export new types |
| `src/shared/types/ipc.ts` | Add background task IPC channels |
| `src/main/ipc/index.ts` | Register background task IPC |

### Dependency Installation

```bash
pnpm add reactflow
pnpm add -D @types/reactflow
```

---

## 10. Acceptance Criteria

### Functional Acceptance

- [ ] Background Task Manager correctly manages tasks
- [ ] Concurrency control works
- [ ] Task status updates in real-time
- [ ] Workflow designer allows dragging nodes
- [ ] Nodes can be connected
- [ ] Workflow can be saved/loaded
- [ ] Workflow can be executed
- [ ] Execution status visualized in real-time
- [ ] Built-in templates available

### UI Acceptance

- [ ] Designer responds smoothly
- [ ] Node styles are aesthetically pleasing
- [ ] Status colors are clear
- [ ] Property panel is user-friendly

### Code Quality

- [ ] Passes `pnpm lint` check
- [ ] Passes `pnpm typecheck` check
- [ ] Code comments in English

---

## 11. Notes

1. **Performance Optimization**: Virtualized rendering needed for large number of nodes
2. **State Synchronization**: Designer state and execution state need to be separated
3. **Error Handling**: Node execution failure needs graceful handling
4. **Undo/Redo**: Designer needs to support undo/redo operations
5. **Keyboard Shortcuts**: Support common shortcuts (delete, copy, paste, etc.)

---

*This plan is written by Claude, executed by Codex, and reviewed by Claude upon completion.*
