---
title: "Frequently Asked Questions (FAQ)"
sidebar_label: "Frequently Asked Questions (FAQ)"
---

# Frequently Asked Questions (FAQ)

> LingShu FAQ | Last updated: 2026-02-01

---

## Installation Issues

### Q: What should I do if node-pty compilation fails during `pnpm install`?

`node-pty` is a native C++ module that requires a build toolchain.

**macOS:**
```bash
xcode-select --install
```

**Windows:**
```bash
# Install Visual Studio Build Tools
npm install -g windows-build-tools
# Or manually install Visual Studio Build Tools + Python 3
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install build-essential python3
```

After installing the build tools, run `pnpm install` again.

---

### Q: Which operating systems are supported?

| Platform | Minimum Version | Architecture |
|----------|----------------|--------------|
| macOS | 11.0 (Big Sur) | Intel (x64) / Apple Silicon (arm64) |
| Windows | 10 (1903+) | x64 |
| Linux | Ubuntu 20.04+ / Fedora 36+ | x64 |

---

### Q: Do I need to install Node.js?

- **Downloaded release package**: No, Electron includes Node.js built-in
- **Building from source**: Requires Node.js 20+ and pnpm 10.26+

---

## Agent Related

### Q: Does LingShu come with a built-in AI model?

No, LingShu does not include any AI models. LingShu interacts with AI through CLI tools. You need to:

1. **Install Agent CLI**: Such as Claude Code, Codex CLI, Gemini CLI
2. **Configure API Key**: Enter the corresponding service's API Key in settings

LingShu can assist in detecting and installing Agent CLI tools.

---

### Q: How do I configure an API Key?

1. Open **Settings -> AI Settings**
2. Select the corresponding AI Provider
3. Enter your API Key
4. Save settings

API Key configuration methods for different Agents:
- **Claude Code**: Can be managed in LingShu settings, or configure directly by running `claude` in the terminal
- **Codex CLI**: Requires an OpenAI API Key
- **Gemini CLI**: Requires a Google AI API Key

---

### Q: What is Claude Code's IDE Bridge?

IDE Bridge is a WebSocket connection between LingShu and Claude Code. It allows Claude to:

- Be aware of the file you currently have open
- Read the code you have selected
- Understand your workspace directory structure

This means you can say "help me modify line 42 of the current file" and Claude can accurately understand the context.

---

### Q: Can Agent conversations be saved?

Yes. LingShu supports session persistence:

- After closing the app, Agent conversation history is saved
- When reopening the same Worktree, you can restore previous conversations
- Implemented through the Agent CLI's `--session-id` / `--resume` parameters

---

### Q: Can I run multiple Agents simultaneously?

Yes. LingShu supports running different Agents simultaneously across different Worktrees:

- Worktree A can run Claude Code
- Worktree B can run Codex CLI
- Each Agent works independently in its own Worktree

---

## Git and Worktree

### Q: What is Git Worktree?

Git Worktree is a built-in Git feature that allows a single repository to have multiple working directories simultaneously, each corresponding to a branch.

Traditional approach:
```
One directory <- Need git checkout to switch branches
```

Worktree approach:
```
repository/
├── main/           <- Main branch directory
├── feature/login/  <- Feature branch independent directory
└── hotfix/bug-123/ <- Hotfix branch independent directory
```

LingShu uses Worktree as a core concept, where each Worktree has its own independent editor, terminal, and Agent state.

---

### Q: Does Worktree take up additional disk space?

Worktrees share the same `.git` directory; only the working directory files take up additional space. For typical projects, the additional space usage is minimal.

---

### Q: Will deleting a Worktree cause code loss?

Deleting a Worktree only removes the physical directory; it does not delete the Git branch. You can:

1. Ensure code is committed before deletion
2. After deletion, the branch still exists in Git
3. Recreate a Worktree when needed

---

## Editor Related

### Q: Which languages does the editor support?

Monaco Editor natively supports syntax highlighting for 100+ languages. LingShu also enhances highlighting for the following languages through Shiki:

- Vue (`.vue`)
- Svelte (`.svelte`)
- Astro (`.astro`)
- And other languages supported by Shiki

---

### Q: How do I change the editor theme?

1. Open **Settings -> Appearance Settings**
2. Select your preferred theme or color scheme
3. The editor and terminal themes will synchronize automatically

---

### Q: What if the file encoding is incorrect?

LingShu uses `jschardet` to automatically detect file encoding and `iconv-lite` for conversion. If detection is incorrect, you can try:

1. Manually selecting the encoding in the editor
2. Ensuring the file is actually in the expected encoding format

---

## Performance Optimization

### Q: What should I do if LingShu uses too much memory?

As an Electron application, LingShu's base memory usage is approximately 200-400MB. The following methods can reduce memory usage:

1. **Close unneeded Worktrees**: Each Worktree has its own independent terminal and Agent instance
2. **Close unused terminals**: Terminal instances continuously consume memory
3. **Reduce the number of open files**: Close unnecessary editor tabs
4. **Stop inactive Agent sessions**

---

### Q: What should I do if the terminal rendering is laggy?

LingShu's terminal prioritizes WebGL rendering. If you experience lag:

1. Ensure your system GPU drivers are up to date
2. LingShu will automatically fall back to DOM rendering (if WebGL is unavailable)
3. Avoid outputting large amounts of data in the terminal (e.g., `cat` on large files)

---

### Q: What should I do if the file tree loads slowly?

For large repositories (tens of thousands of files):

1. Ensure `.gitignore` is properly configured to exclude large directories like `node_modules`
2. File monitoring automatically follows `.gitignore` rules
3. Use global search (ripgrep) instead of file tree browsing to find files

---

## Network and Proxy

### Q: How do I configure a proxy?

LingShu supports HTTP/HTTPS proxy configuration:

1. Open **Settings -> General Settings**
2. Configure the proxy address

Or through environment variables:
```bash
export HTTP_PROXY=http://proxy:port
export HTTPS_PROXY=http://proxy:port
```

---

### Q: What should I do if API calls fail?

1. **Check API Key**: Ensure the API Key is correct and not expired
2. **Check network**: Ensure you can access the API service address
3. **Check proxy**: If using a proxy, ensure the proxy configuration is correct
4. **Check logs**: View the Agent CLI error output in the terminal

---

## Other

### Q: Is LingShu open source?

Yes, LingShu is open source under the MIT License, with source code hosted on GitHub.

For open source acknowledgments and third-party resource information, see [NOTICE.md](https://github.com/thornboo/LingShu/blob/master/NOTICE.md).

---

### Q: How can I contribute?

Please refer to [CONTRIBUTING.md](https://github.com/thornboo/LingShu/blob/master/CONTRIBUTING.md) for development environment setup and contribution process.

---

### Q: How does auto-update work?

LingShu uses `electron-updater` + GitHub Release for automatic updates:

1. The app automatically checks for updates on startup
2. When a new version is found, an update notification appears
3. After user confirmation, it automatically downloads and installs
4. Restart the app to complete the update

---

### Q: How do I report a bug?

1. Go to the [GitHub Issues](https://github.com/thornboo/LingShu/issues) page
2. Create a new Issue
3. Describe the steps to reproduce the problem
4. Include system information and error logs

---

## Related Documents

- [Getting Started](../guide/getting-started)
- [Feature Descriptions](../features/code-editor)
- [Tutorials](../tutorials/basic-operations)

---

*This document provides frequently asked questions and answers for LingShu.*
