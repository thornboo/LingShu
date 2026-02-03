---
title: "Gemini CLI Integration"
sidebar_label: "Gemini CLI Integration"
---

# Gemini CLI Integration

> Google Gemini CLI Usage Guide | Last Updated: 2026-02-02

---

## Overview

**Gemini CLI** is a command-line tool from Google, powered by the latest Gemini 3 series models. LingShu integrates Gemini CLI to provide an ultra-fast AI assistance experience.

---

## Core Capabilities

Currently, Gemini CLI primarily provides **conversational interaction** capabilities in LingShu.

- **Ultra-Fast Response**: The Gemini 3 Flash model provides industry-leading response speeds.
- **Long Context**: Supports processing conversations with extra-long context.

> **Note**: Unlike Claude Code and Codex CLI, Gemini CLI currently serves primarily as a conversational assistant and does not yet support direct file editing and terminal execution (pending official CLI updates).

---

## AI Feature Integration

In **Settings** -> **AI**, you can configure Gemini CLI as the backend for the following features:

1. **Commit Message Generator**
2. **Code Review**
3. **Branch Name Generator**

---

## Configuration Details

### Model Selection

LingShu currently supports the following Gemini models:

- **gemini-3-pro-preview**: More capable professional model, suitable for handling complex logic.
- **gemini-3-flash-preview**: Ultra-fast lightweight model, suitable for quick Q&A and simple tasks.

---

## Usage Recommendations

- **Quick Q&A**: Use the Flash model for daily code queries and concept explanations to experience instant responses.
- **Commit Message Generation**: The Flash model is well-suited for quickly generating standardized commit messages.
- **Long Document Analysis**: Leverage Gemini's long context window advantage by pasting long documents or logs for analysis.

---

## Related Documentation

- [Agent Collaboration](./agent-collaboration)
- [Codex Integration](./codex-integration)
- [Settings System](./settings-system)
