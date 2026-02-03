---
title: "Phase 2: Workflow Engine"
sidebar_label: "Phase 2: Workflow Engine"
---

## 0. Design Goals

Implement an intelligent development workflow engine that breaks down complex development tasks into standardized phases, completed through role-based Agent collaboration.

**Core Modules**:
1. **Four-Phase Workflow**: Evaluate → Analyze → Design → Develop
2. **Solution Package Mechanism**: Structured task definition and tracking
3. **Role System**: Specialized Agent collaboration

---

## 1. Standard Workflow Design

LingShu defines a standard four-phase development process:

### 1.1 Evaluate (Requirements Evaluation)
- **Input**: User's natural language description
- **Processing**:
  - Identify requirement type (Feature/Bugfix/Refactor)
  - Evaluate requirement clarity (scoring mechanism)
  - Supplement missing information
- **Output**: Clear requirements definition document

### 1.2 Analyze (Project Analysis)
- **Input**: Requirements definition
- **Processing**:
  - Global codebase search
  - Dependency analysis
  - Determine impact scope
- **Output**: Technical analysis report

### 1.3 Design (Solution Design)
- **Input**: Technical analysis report
- **Processing**:
  - Develop technical solution (proposal.md)
  - Break down specific tasks (tasks.md)
  - Architecture review
- **Output**: Executable solution package

### 1.4 Develop (Development Implementation)
- **Input**: Solution package
- **Processing**:
  - Execute tasks one by one
  - Write code and tests
  - Run validation
- **Output**: Committed code changes

---

## 2. Solution Package

The solution package is the core data structure of LingShu workflow, used to encapsulate all information for a change.

### 2.1 Directory Structure

```
.lingshu/packages/
└── 202602021030_add_login_feature/  # Package ID (timestamp + brief description)
    ├── proposal.md      # Solution description
    ├── tasks.md         # Task list
    ├── context.json     # Context data
    └── status.json      # Execution status
```

### 2.2 Key File Templates

#### proposal.md Template
```markdown
# Change Proposal

## Background
User needs to implement...

## Goals
1. ...
2. ...

## Technical Solution
- Frontend: Use ...
- Backend: Implement ...

## Risk Assessment
- ...
```

#### tasks.md Template
```markdown
# Task List

- [ ] 1. Create API interface file @src/api/user.ts
- [ ] 2. Implement login page component @src/pages/Login.tsx
- [ ] 3. Add routing configuration
```

---

## 3. Role System

To improve task execution expertise, LingShu introduces the concept of "roles".

### 3.1 Built-in Roles

| Role | ID | Responsibility | Applicable Phase |
|------|-----|----------------|------------------|
| **Sisyphus** | `sisyphus` | Chief orchestrator, responsible for process flow | Full process |
| **Oracle** | `oracle` | Architect, responsible for technical decisions | Analyze, Design |
| **Explore** | `explore` | Searcher, responsible for codebase retrieval | Analyze |
| **Librarian** | `librarian` | Documentarian, responsible for documentation | Design |
| **Coder** | `coder` | Programmer, responsible for code implementation | Develop |

### 3.2 Role Definition

Each role includes:
- **System Prompt**: Defines the role's persona and behavioral guidelines
- **Tool Whitelist**: List of usable tools
- **Model Preference**: Preferred model type (e.g., Oracle prefers models with strong reasoning capabilities)

---

## 4. Implementation Plan

### 4.1 Foundation Architecture
- [ ] Define `WorkflowDefinition` data structure
- [ ] Implement solution package manager `PackageManager`
- [ ] Define `AgentRole` interface

### 4.2 Phase Implementation
- [ ] Implement Evaluate phase logic
- [ ] Implement Analyze phase logic
- [ ] Implement Design phase logic
- [ ] Implement Develop phase logic

### 4.3 Orchestration Layer
- [ ] Implement `WorkflowEngine` state machine
- [ ] Integrate into Agent Panel UI

---

## 5. Acceptance Criteria

1. **Complete Process**: After user inputs requirements, can automatically flow through all four phases.
2. **Middleware Visibility**: User can view and modify `proposal.md` and `tasks.md`.
3. **Recoverable**: Can continue from breakpoint after interruption.
