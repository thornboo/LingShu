---
title: "Claude Integration"
sidebar_label: "Claude Integration"
---

# Claude Integration

> Claude Code Deep Integration Features | Last Updated: 2026-02-01

---

## Overview

Claude Code is LingShu's preferred Agent, with the deepest integration support.

---

## IDE Bridge

IDE Bridge is the WebSocket connection between LingShu and Claude Code, giving Claude full IDE awareness capabilities.

### Features

- **Editor Awareness**: Claude can perceive the file you currently have open
- **Selection Sync**: Claude can read the code you have selected
- **Cursor Position**: Claude knows where your cursor is located
- **Workspace Awareness**: Claude understands the workspace directory structure

### Use Cases

With IDE Bridge, you can interact with Claude like this:

```
"Help me modify line 42 of the current file"
"Explain the code I've selected"
"Add a function at the current cursor position"
```

Claude can accurately understand these context-dependent instructions.

---

## API Provider Management

Visually manage Claude API configuration in LingShu.

### Opening Settings

1. Open **Settings → Claude Provider**
2. View and manage API configurations

### Configuration Options

- **API Key**: Claude API key
- **Base URL**: API endpoint address (for proxy services)
- **Model Selection**: Select the model version to use

### Configuration File Location

```
~/.claude/settings.json
```

---

## MCP Server Management

MCP (Model Context Protocol) can extend Claude's tool capabilities.

### What is MCP

MCP is a protocol introduced by Anthropic that allows Claude to use external tools:

- File system access
- Database queries
- API calls
- Custom tools

### Configuring MCP Servers

1. Open **Settings → MCP Settings**
2. Click **Add Server**
3. Configure server parameters:
   - Server name
   - Command
   - Arguments
   - Environment variables

### Configuration File Location

```
~/.claude.json
```

### Example Configuration

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/directory"]
    }
  }
}
```

---

## Prompt Management

Manage project-level Claude instructions.

### What is a Prompt

A Prompt refers to the `CLAUDE.md` file, containing project-specific instructions:

- Project background information
- Code standards
- Tech stack description
- Special considerations

### Editing Prompts

1. Open **Settings → Prompt Settings**
2. Edit the `CLAUDE.md` file content
3. After saving, instructions are automatically injected into Claude conversations

### Prompt Hierarchy

LingShu supports multi-level Prompts:

- **Global Prompt**: `~/.claude/CLAUDE.md`
- **Project Prompt**: `CLAUDE.md` in the project root directory

Project Prompts override conflicting configurations in Global Prompts.

---

## Hook Injection

Configure Claude Code hook behavior.

### What are Hooks

Hooks are custom logic triggered when Claude performs specific actions:

- Before task starts
- After task completes
- Before file modification
- Before command execution

### Configuring Hooks

1. Open **Settings → Hook Settings**
2. Add or edit Hook rules
3. Configure trigger conditions and execution scripts

### Configuration File Location

```
~/.claude/hooks/
```

---

## Plugin Management

Manage Claude plugin extensions.

### Plugin Browser

1. Open **Settings → Plugin Settings**
2. Browse available plugins
3. Click to install/uninstall

### Installed Plugins

View and manage installed plugins.

---

## Status Monitoring

LingShu provides real-time monitoring of Claude execution status:

### Status Line

The bottom of the Agent panel displays current status:

- **Idle**: Waiting for input
- **Thinking**: Claude is analyzing
- **Running**: Claude is executing an operation
- **Complete**: Task finished

### Task Notifications

Configure notifications after task completion:

- System notifications
- Sound alerts
- Custom Hooks

---

## Related Documentation

- [Agent Collaboration](./agent-collaboration)
- [Initial Configuration](../guide/initial-configuration)

---

*This document describes LingShu's deep integration features with Claude Code.*
