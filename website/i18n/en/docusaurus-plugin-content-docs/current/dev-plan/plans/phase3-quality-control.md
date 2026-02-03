---
title: "Phase 3: Quality Control"
sidebar_label: "Phase 3: Quality Control"
---

## 0. Design Goals

Establish a multi-layered quality control system to ensure the security, correctness, and maintainability of AI-generated code.

**Core Modules**:
1. **Ralph Loop**: Automated "generate-detect-fix" cycle.
2. **Acceptance System**: Phase-level, gate-level, and flow-level quality gates.
3. **Security Detection**: EHRB high-risk behavior interception.

---

## 1. Ralph Loop (Quality Control Cycle)

Ralph Loop is LingShu's built-in core quality assurance mechanism, simulating the self-review process of human programmers.

### 1.1 Cycle Logic

```mermaid
graph TD
    Start[Generate Code] --> Check[Run Detection]
    Check -->|Pass| Success[Complete]
    Check -->|Fail| Analyze[Analyze Error]
    Analyze --> Fix[Attempt Fix]
    Fix --> Check
    Check -->|Retry > 5 times| Fail[Manual Intervention]
```

### 1.2 Detection Dimensions

| Dimension | Tool/Method | Failure Handling |
|-----------|-------------|------------------|
| **Syntax Error** | TSC / Linter | Auto fix |
| **Logic Error** | Unit Test | Analyze test report then fix |
| **Standard Violation** | Biome / Prettier | Auto format |
| **Hallucination Detection** | Static Analysis | Regenerate |

---

## 2. Three-Layer Acceptance System

To prevent errors from propagating through the workflow, LingShu sets up three lines of defense.

### 2.1 Phase Acceptance
Check after each small task is completed.
- **Trigger Timing**: When a single Task is completed.
- **Check Items**: Code compiles, basic tests pass.

### 2.2 Gate Acceptance
Check when workflow phases switch.
- **Trigger Timing**: Phase switches like Design → Develop.
- **Check Items**: Documentation completeness, key decision confirmation.

### 2.3 Flow Acceptance
Final check before the entire requirement is delivered.
- **Trigger Timing**: End of Develop phase.
- **Check Items**: Integration tests, manual Code Review.

---

## 3. EHRB Security Detection

**EHRB (Extremely High Risk Behaviors)** detection is used to prevent AI from executing dangerous operations.

### 3.1 Interception Rules
- **File Operations**: Delete root directory, modify `.git` directory, modify sensitive configuration files.
- **Network Operations**: Send data to unauthorized domains.
- **System Commands**: Execute high-risk commands like `rm -rf /`, `mkfs`.

### 3.2 Handling Mechanism
- **Detection**: Intercept before Agent executes Tool call.
- **Action**: Pause execution, pop up "High-Risk Operation Confirmation" dialog.
- **Authorization**: Can only proceed after user manually confirms.

---

## 4. Implementation Plan

### 4.1 Ralph Loop
- [ ] Implement `LinterCheck` tool
- [ ] Implement `TypeCheck` tool
- [ ] Wrap `CorrectionLoop` logic

### 4.2 Acceptance System
- [ ] Define `AcceptanceCriteria` interface
- [ ] Implement acceptance checkers for each phase

### 4.3 Security Module
- [ ] Implement `RiskAnalyzer`
- [ ] Develop security confirmation UI

---

## 5. Acceptance Criteria

1. **Auto Fix**: Agent can automatically fix simple syntax errors without manual intervention.
2. **Security Interception**: High-risk operations must be successfully intercepted and prompted.
3. **Quality Closure**: Code that cannot pass tests will not be committed.
