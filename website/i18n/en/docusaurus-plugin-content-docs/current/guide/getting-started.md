---
title: "Getting Started"
sidebar_label: "Getting Started"
---

# Getting Started

> LingShu Installation and First Use Guide | Last Updated: 2026-02-01

---

## System Requirements

### Runtime Requirements

| Platform | Minimum Version | Architecture |
|----------|-----------------|--------------|
| macOS | 11.0 (Big Sur) | Intel (x64) / Apple Silicon (arm64) |
| Windows | 10 (1903+) | x64 |
| Linux | Ubuntu 20.04+ / Fedora 36+ | x64 |

### Prerequisites

- **Git** 2.20+ (required for Worktree functionality)
- **At least one AI Agent CLI** (optional, LingShu can assist with installation):
  - [Claude Code](https://docs.anthropic.com/en/docs/claude-code) - Recommended
  - [Codex CLI](https://github.com/openai/codex)
  - [Gemini CLI](https://github.com/google/gemini-cli)

---

## Installation Methods

### Method 1: Download from Releases (Recommended)

1. Go to the [GitHub Releases](https://github.com/thornboo/LingShu/releases) page
2. Download the appropriate installer for your platform:

| Platform | Installer Format |
|----------|------------------|
| macOS | `.dmg` |
| Windows | `.exe` (NSIS installer) |
| Linux | `.AppImage` / `.deb` |

3. Install and launch LingShu

### Method 2: Build from Source

**Prerequisites**:

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 10.26+
- Git 2.20+
- C/C++ build toolchain (for compiling `node-pty` native dependency)
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Windows**: Visual Studio Build Tools + Python 3
  - **Linux**: `build-essential` package

**Build Steps**:

```bash
# 1. Clone the repository
git clone https://github.com/thornboo/LingShu.git
cd LingShu

# 2. Install dependencies
pnpm install

# 3. Run in development mode
pnpm dev

# 4. Build the application (optional)
pnpm build:mac    # macOS
pnpm build:win    # Windows
pnpm build:linux  # Linux
```

> **Tip**: During `pnpm install`, the `node-pty` native module will be compiled. If you encounter compilation errors, ensure you have installed the C/C++ build toolchain.

---

## First Launch

After launching LingShu, you will see the main interface. Complete the following configuration:

1. **Add a Git Repository** — See [Interface Overview](./interface-overview)
2. **Configure AI Agent** — See [Initial Configuration](./initial-configuration)

---

## Next Steps

- Learn about the interface layout → [Interface Overview](./interface-overview)
- Configure Agent and API → [Initial Configuration](./initial-configuration)
- Explore all features → [Feature Guides](../features/code-editor)
- Learn detailed tutorials → [Tutorials](../tutorials/basic-operations)
- Having issues? → [FAQ](../project/faq)

---

*This document helps users quickly install and launch LingShu.*
