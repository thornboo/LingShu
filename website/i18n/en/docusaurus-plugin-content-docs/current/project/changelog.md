---
title: "Changelog"
sidebar_label: "Changelog"
---

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

> For the English root version, see [CHANGELOG.md](https://github.com/thornboo/LingShu/blob/master/CHANGELOG.md)

## [Unreleased]

### Added
- Improved documentation system (architecture, getting-started, features, user-guide, FAQ, etc.)
- Added feature implementation progress tracking document
- Docs site migration: docs source consolidated under `website/` (Chinese in `website/docs/`; English in `website/i18n/en/docusaurus-plugin-content-docs/current/`)

### Changed
- Rewrote system architecture documentation, updated to LingShu architecture docs
- Rewrote README.md to comprehensively showcase project features
- Expanded CONTRIBUTING.md with Electron development considerations
- Updated development guidelines: code comments language changed to English

### Fixed
- Removed incorrect better-sqlite3 tech stack reference from README.md

## [0.1.0] - 2026-01-30

### Initial Release

LingShu v0.1.0 is officially released, providing a complete IDE experience and foundational multi-Agent collaboration capabilities.

#### IDE Core Experience

- **Monaco Code Editor**: Local Worker configuration, Shiki syntax enhancement, Ghostty theme synchronization
- **xterm.js Integrated Terminal**: WebGL rendering priority, link recognition (`file.ts:10:5` click-to-jump), macOS shortcut optimization
- **File Tree Browser**: Directory expand/collapse, file type icons, encoding detection (jschardet + iconv-lite)
- **Tab Management**: Multi-tab, drag-and-drop reordering, unsaved changes reminder
- **Auto Save**: Debounced auto-save mechanism
- **Global Search**: ripgrep-powered fast full-text search

#### Git Version Control

- **Git Worktree Management**: Create, switch, delete, list
- **Version Control Panel**: Changed files list, stage/unstage
- **Commit Operations**: Commit, push, pull
- **Diff Viewer**: File diff comparison
- **Commit History**: Commit log viewer
- **Three-Way Merge Tool**: Visual merge conflict resolution
- **AI-Generated Commit Messages**: AI-powered automatic commit message generation
- **AI-Generated Branch Names**: AI-powered automatic branch name generation

#### Multi-Agent Support

- **Claude Code**: Full conversation + editing + terminal + file writing
- **Codex CLI**: Full conversation + editing + terminal + file writing
- **Gemini CLI**: Conversation functionality
- **Custom CLI Agent**: Support for registering custom CLI tools
- **Session Persistence**: Cross-session conversation context restoration
- **Agent Grouping**: Session group management

#### Deep Claude Integration

- **IDE Bridge**: WebSocket real-time synchronization of editor selection and cursor
- **API Provider Management**: Visual management of `~/.claude/settings.json`
- **MCP Server Management**: Visual management of `~/.claude.json`
- **Prompt Management**: CLAUDE.md project instruction management
- **Hook Injection**: `~/.claude/hooks/` hook configuration
- **Plugin Management**: Claude plugin installation/removal

#### AI Code Review

- **Streaming Code Review**: Real-time streaming review output

#### Application Infrastructure

- **Auto Update**: electron-updater + GitHub Release
- **Cross-Platform Build**: macOS (DMG) / Windows (NSIS) / Linux (AppImage)
- **System Notifications**: Electron native notifications
- **Window Management**: Maximize/minimize/fullscreen
- **Proxy Configuration**: HTTP/HTTPS proxy support
- **CLI Tool Detection/Installation**: Detect and assist in installing Agent CLI
- **Application Detection**: Detect system-installed IDEs/editors
- **Remote Sharing (Hapi)**: Cloudflare tunnel remote sharing

#### Settings System

- **8 Settings Pages**: General, Appearance, AI, Editor, Agent, Shortcuts, Integration, Hapi
- **Floating Settings Window**: Draggable floating window mode
- **Claude Provider Configuration**: Visual Claude API configuration
- **MCP Configuration Panel**: MCP server management interface
- **Prompt Editor**: CLAUDE.md editing interface
- **Plugin Browser**: Claude plugin marketplace

#### Branding and Infrastructure

- Renamed from EnsoAI to LingShu
- Updated application ID (`com.lingshu.app`)
- Updated URL protocol and brand assets
- Established project documentation system
