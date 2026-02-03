# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> 中文版本请参阅 [变更日志](docs/project/changelog.md)

## [Unreleased]

### Added
- Complete documentation system (architecture, getting-started, features, user-guide, faq, etc.)
- Implementation status tracking document
- Documentation language standardization: English for root directory, Chinese for docs/

### Changed
- Rewrote system architecture documentation, updated for LingShu architecture
- Rewrote README.md to comprehensively showcase project features
- Expanded CONTRIBUTING.md with Electron development notes
- Development standards update: code comments language changed to English

### Fixed
- Removed incorrect better-sqlite3 tech stack reference from README.md

## [0.1.0] - 2026-01-30

### Initial Version Release

LingShu v0.1.0 is officially released, providing a complete IDE experience and foundational multi-agent collaboration capabilities.

#### IDE Core Experience

- **Monaco Code Editor**: Local Worker configuration, Shiki syntax enhancement, Ghostty theme sync
- **xterm.js Integrated Terminal**: WebGL rendering priority, link recognition (`file.ts:10:5` click to jump), macOS shortcut optimization
- **File Tree Browser**: Directory expand/collapse, file type icons, encoding detection (jschardet + iconv-lite)
- **Tab Management**: Multi-tab, drag-and-drop sorting, unsaved reminder
- **Auto Save**: Debounced auto-save mechanism
- **Global Search**: ripgrep-powered fast full-text search

#### Git Version Control

- **Git Worktree Management**: Create, switch, delete, list
- **Version Control Panel**: Changed files list, stage/unstage
- **Commit Operations**: Commit, push, pull
- **Diff Viewer**: File diff comparison
- **Commit History**: Commit log viewer
- **Three-Way Merge Tool**: Visual merge conflict resolution
- **AI-Generated Commit Messages**: AI auto-generates commit messages
- **AI-Generated Branch Names**: AI auto-generates branch names

#### Multi-Agent Support

- **Claude Code**: Full conversation + editing + terminal + file writing
- **Codex CLI**: Full conversation + editing + terminal + file writing
- **Gemini CLI**: Conversation functionality
- **Custom CLI Agent**: Support for registering custom CLI tools
- **Session Persistence**: Cross-session conversation context restoration
- **Agent Grouping**: Session group management

#### Deep Claude Integration

- **IDE Bridge**: WebSocket real-time sync of editor selection and cursor
- **API Provider Management**: Visual management of `~/.claude/settings.json`
- **MCP Server Management**: Visual management of `~/.claude.json`
- **Prompt Management**: CLAUDE.md project instruction management
- **Hook Injection**: `~/.claude/hooks/` hook configuration
- **Plugin Management**: Claude plugin install/remove

#### AI Code Review

- **Streaming Code Review**: Real-time streaming review output

#### Application Infrastructure

- **Auto Update**: electron-updater + GitHub Release
- **Cross-Platform Build**: macOS (DMG) / Windows (NSIS) / Linux (AppImage)
- **System Notifications**: Electron native notifications
- **Window Management**: Maximize/minimize/fullscreen
- **Proxy Configuration**: HTTP/HTTPS proxy support
- **CLI Tool Detection/Installation**: Detect and assist installation of Agent CLI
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

- Renamed from EnsoAI to LingShu (灵枢)
- Updated application ID (`com.lingshu.app`)
- Updated URL protocol and branding assets
- Established project documentation system
