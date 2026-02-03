---
title: "Codex CLI Integration"
sidebar_label: "Codex CLI Integration"
---

# Codex CLI Integration

> OpenAI Codex CLI Usage Guide | Last Updated: 2026-02-02

---

## Overview

**Codex CLI** is a command-line tool from OpenAI with powerful code generation and reasoning capabilities. LingShu deeply integrates it as a full-featured development assistant.

---

## Core Capabilities

Similar to Claude Code, Codex CLI has full operational permissions in LingShu:

- **Conversational Interaction**: Natural language Q&A.
- **Code Editing**: Directly modify project files.
- **Terminal Execution**: Run shell commands.
- **File Operations**: Create, read, and write files.

---

## AI Feature Integration

In **Settings** -> **AI**, you can configure Codex CLI as the backend for the following features:

1. **Commit Message Generator**
2. **Code Review**
   > **Note**: Codex CLI does not currently support streaming output. Review results will be displayed all at once after generation is complete.
3. **Branch Name Generator**

---

## Configuration Details

### Model Selection

LingShu currently supports the following Codex models:

- **gpt-5.2**: Standard model, balancing speed and capability.
- **gpt-5.2-codex**: Code-optimized version with stronger programming capabilities.

### Reasoning Level

A key feature of Codex CLI is adjustable reasoning depth. In AI settings, you can specify reasoning levels for different tasks:

| Level | Description | Use Case |
|-------|-------------|----------|
| **None** | No reasoning | Simple instructions, fast response |
| **Minimal** | Minimal reasoning | Basic code completion |
| **Low** | Low reasoning | Regular code generation |
| **Medium** | Medium reasoning | Default setting, suitable for most tasks |
| **High** | High reasoning | Complex logic design, refactoring |
| **xHigh** | Extra-high reasoning | Deep architectural analysis, difficult bug fixes |

---

## Usage Recommendations

- **Preferred for Complex Tasks**: For complex refactoring or architectural design requiring deep thinking, set reasoning level to `High` or `xHigh`.
- **Daily Development**: `Medium` level is sufficient for most daily development needs.
- **Fast Response**: For simple commit message generation, try lowering the reasoning level for faster speed.

---

## Related Documentation

- [Agent Collaboration](./agent-collaboration)
- [Claude Integration](./claude-integration)
- [Settings System](./settings-system)
