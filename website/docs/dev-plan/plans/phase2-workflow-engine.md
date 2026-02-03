---
title: "Phase 2：工作流引擎"
sidebar_label: "Phase 2：工作流引擎"
---

## 〇、设计目标

实现一个智能化的研发工作流引擎，将复杂的开发任务拆解为标准化的阶段，并通过角色化的 Agent 协作完成。

**核心模块**：
1. **四阶段工作流**：Evaluate → Analyze → Design → Develop
2. **方案包机制**：结构化的任务定义与追踪
3. **角色系统**：专业分工的 Agent 协作

---

## 一、标准工作流设计

灵枢定义了标准的四阶段研发流程：

### 1.1 Evaluate (需求评估)
- **输入**：用户的自然语言描述
- **处理**：
  - 识别需求类型（Feature/Bugfix/Refactor）
  - 评估需求清晰度（评分机制）
  - 补充缺失信息
- **输出**：清晰的需求定义文档

### 1.2 Analyze (项目分析)
- **输入**：需求定义
- **处理**：
  - 全局代码库搜索
  - 依赖关系分析
  - 确定影响范围
- **输出**：技术分析报告

### 1.3 Design (方案设计)
- **输入**：技术分析报告
- **处理**：
  - 制定技术方案（proposal.md）
  - 拆解具体任务（tasks.md）
  - 架构评审
- **输出**：可执行的方案包

### 1.4 Develop (开发实施)
- **输入**：方案包
- **处理**：
  - 逐个执行任务
  - 编写代码与测试
  - 运行验证
- **输出**：提交的代码变更

---

## 二、方案包 (Solution Package)

方案包是灵枢工作流的核心数据结构，用于封装一次变更的所有信息。

### 2.1 目录结构

```
.lingshu/packages/
└── 202602021030_add_login_feature/  # 方案包 ID (时间戳 + 简述)
    ├── proposal.md      # 方案说明
    ├── tasks.md         # 任务清单
    ├── context.json     # 上下文数据
    └── status.json      # 执行状态
```

### 2.2 关键文件模板

#### proposal.md 模板
```markdown
# 变更提案

## 背景
用户需要实现...

## 目标
1. ...
2. ...

## 技术方案
- 前端：使用 ...
- 后端：实现 ...

## 风险评估
- ...
```

#### tasks.md 模板
```markdown
# 任务清单

- [ ] 1. 创建 API 接口文件 @src/api/user.ts
- [ ] 2. 实现登录页面组件 @src/pages/Login.tsx
- [ ] 3. 添加路由配置
```

---

## 三、角色系统 (Role System)

为了提高任务执行的专业度，灵枢引入了“角色”概念。

### 3.1 内置角色

| 角色 | ID | 职责 | 适用阶段 |
|------|----|------|----------|
| **Sisyphus** | `sisyphus` | 总编排，负责流程流转 | 全流程 |
| **Oracle** | `oracle` | 架构师，负责技术决策 | Analyze, Design |
| **Explore** | `explore` | 搜索员，负责代码库检索 | Analyze |
| **Librarian** | `librarian` | 文档员，负责文档编写 | Design |
| **Coder** | `coder` | 程序员，负责代码实现 | Develop |

### 3.2 角色定义

每个角色包含：
- **System Prompt**：定义角色的人设和行为准则
- **Tool Whitelist**：可使用的工具列表
- **Model Preference**：偏好的模型类型（如 Oracle 偏好推理能力强的模型）

---

## 四、实施计划

### 4.1 基础架构
- [ ] 定义 `WorkflowDefinition` 数据结构
- [ ] 实现方案包管理器 `PackageManager`
- [ ] 定义 `AgentRole` 接口

### 4.2 阶段实现
- [ ] 实现 Evaluate 阶段逻辑
- [ ] 实现 Analyze 阶段逻辑
- [ ] 实现 Design 阶段逻辑
- [ ] 实现 Develop 阶段逻辑

### 4.3 编排层
- [ ] 实现 `WorkflowEngine` 状态机
- [ ] 集成到 Agent 面板 UI

---

## 五、验收标准

1. **流程完整**：用户输入需求后，能自动流转完四个阶段。
2. **中间件可见**：用户可以查看并修改 `proposal.md` 和 `tasks.md`。
3. **可恢复**：中断后可从断点继续执行。