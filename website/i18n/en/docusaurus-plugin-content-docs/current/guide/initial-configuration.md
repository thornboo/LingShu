---
title: "Initial Configuration"
sidebar_label: "Initial Configuration"
---

# Initial Configuration

> Agent and API Configuration Guide | Last Updated: 2026-02-01

---

## Configuration Overview

First-time use of LingShu requires completing the following configuration:

1. **Add a Git Repository**
2. **Install Agent CLI Tools**
3. **Configure API Keys**

---

## Adding a Git Repository

### Method 1: Open Local Repository

1. Click the **+** button in the repository sidebar
2. Select **Open Local Repository**
3. Choose a local Git repository directory
4. The repository will appear in the sidebar list

### Method 2: Clone Remote Repository

1. Click the **Clone** button in the repository sidebar
2. Enter the Git repository URL
3. Choose a storage location
4. Wait for the clone to complete

> **Tip**: LingShu automatically detects whether a directory is a valid Git repository.

---

## Installing Agent CLI

LingShu interacts with AI Agents through CLI tools. First-time use requires installing at least one Agent CLI.

### Automatic Detection

LingShu automatically detects installed Agent CLIs on your system:

- Claude Code (`claude`)
- Codex CLI (`codex`)
- Gemini CLI (`gemini`)

Open **Settings → Agent Settings** to view detection results.

### Installing Claude Code (Recommended)

Claude Code is LingShu's preferred Agent, with the deepest integration:

```bash
# Install using npm
npm install -g @anthropic-ai/claude-code

# Verify installation
claude --version
```

Or use the installation wizard in LingShu:

1. Open **Settings → Agent Settings**
2. Find Claude Code
3. Click the **Install** button

### Installing Other Agents

**Codex CLI** (example):

```bash
npm install -g @openai/codex
```

**Gemini CLI** (example):

```bash
npm install -g @google/gemini-cli
```

> **Note**: Please install according to the actual CLI tool names you use. LingShu will automatically detect `codex` and `gemini` commands in your PATH.

---

## Configuring API Keys

### Claude API

There are two ways to configure the Claude API:

**Method 1: Through LingShu Settings**

1. Open **Settings → Claude Provider**
2. Select or add a Provider
3. Enter API Key and Base URL
4. Save settings

**Method 2: Edit Configuration File Directly**

Configuration file location: `~/.claude/settings.json`

### OpenAI API (for Codex)

1. Open **Settings → AI Settings**
2. Find Codex-related configuration (if custom Provider is supported)
3. Or edit the configuration file directly: `~/.codex/auth.json`

```json
{
  "OPENAI_API_KEY": "sk-..."
}
```

### Google API (for Gemini)

1. Open **Settings → AI Settings**
2. Find Gemini-related configuration
3. Or edit the configuration file directly: `~/.gemini/settings.json`

```json
{
  "apiKey": "AIza..."
}
```

---

## Claude Advanced Configuration

As the preferred Agent, Claude Code supports more configuration options.

### API Provider Management

1. Open **Settings → Claude Provider**
2. View and manage API configurations
3. Support switching between multiple Providers

Configuration file location: `~/.claude/settings.json`

### MCP Server Configuration

MCP (Model Context Protocol) can extend Claude's tool capabilities:

1. Open **Settings → MCP Settings**
2. Add MCP servers
3. Configure server parameters

Configuration file location: `~/.claude.json`

### Prompt Management

Manage project-level Claude instructions:

1. Open **Settings → Prompt Settings**
2. Edit the `CLAUDE.md` file
3. Project-level instructions are automatically injected into Claude conversations

### Hook Injection

Configure Claude Code hook behavior:

1. Open **Settings → Hook Settings**
2. Add or edit Hook rules

Configuration file location: `~/.claude/hooks/`

---

## Verifying Configuration

After completing configuration, verify everything works:

1. Select a repository
2. Switch to the Agent panel
3. Select the configured Agent
4. Enter a simple test message (e.g., "Hello")
5. Confirm the Agent responds normally

If you encounter issues, check:

- Is the API Key correct?
- Is the CLI tool installed correctly?
- Is the network connection normal? (proxy configuration may be needed)

---

## Proxy Configuration

If you need to access APIs through a proxy:

1. Open **Settings → General Settings**
2. Configure the proxy address

Or set environment variables:

```bash
export HTTP_PROXY=http://proxy:port
export HTTPS_PROXY=http://proxy:port
```

---

## Next Steps

- Explore all features → [Feature Guides](../features/code-editor)
- Learn detailed tutorials → [Tutorials](../tutorials/basic-operations)
- Having issues? → [FAQ](../project/faq)

---

*This document helps users complete the initial configuration for using LingShu.*
