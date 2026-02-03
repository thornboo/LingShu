---
title: "Phase 1: Zero Config"
sidebar_label: "Phase 1: Zero Config"
---

## 0. Core Design

**Goal**: Achieve an out-of-the-box zero-configuration experience through intelligent presets and automated configuration, lowering the barrier to entry for users.

**Key Modules**:
1. **API Provider Preset System**: Built-in configurations for mainstream model service providers.
2. **MCP Service Ecosystem**: One-click enablement of commonly used MCP tools.
3. **Intelligent Configuration Management**: Multi-source configuration merging and persistence.

---

## 1. API Provider Preset System

### 1.1 Data Structure Design

Define the preset structure in `src/shared/data/provider-presets.ts`:

```typescript
export interface ApiProviderPreset {
  id: string;          // Unique identifier (e.g., '302ai-claude')
  name: string;        // Display name (e.g., '302.AI')
  description: string; // Description
  type: 'claude' | 'codex' | 'gemini'; // Applicable Agent type

  // Basic configuration
  baseUrl: string;     // API endpoint
  authType: 'header' | 'query' | 'body'; // Authentication method
  authKey: string;     // Authentication key name (e.g., 'Authorization', 'key')

  // Model list
  models: {
    id: string;        // Model ID
    name: string;      // Display name
    contextWindow: number; // Context window size
  }[];

  // Help information
  helpUrl: string;     // Tutorial link for obtaining Key
}
```

### 1.2 Preset List

LingShu includes the following built-in Provider presets:

```typescript
export const API_PROVIDER_PRESETS: ApiProviderPreset[] = [
  // 302.AI (Claude)
  {
    id: '302ai-claude',
    name: '302.AI',
    type: 'claude',
    baseUrl: 'https://api.302.ai/v1',
    // ...
  },
  // PackyCode
  {
    id: 'packycode',
    name: 'PackyCode',
    // ...
  },
  // GLM (Zhipu AI)
  {
    id: 'glm',
    name: 'Zhipu AI (GLM)',
    // ...
  },
  // ... other presets
];
```

---

## 2. Configuration Management and Persistence

### 2.1 Writing to Native Configuration

To ensure compatibility, LingShu writes configurations to the native configuration files of each Agent CLI.

**Claude Code**: `~/.claude/settings.json`
**Codex CLI**: `~/.codex/config.toml`
**Gemini CLI**: `~/.gemini/settings.json`

### 2.2 TOML Editor Wrapper

For the TOML format used by Codex CLI, LingShu needs to wrap a WASM-based TOML editor to ensure that user's original comments and formatting are preserved when modifying configurations.

**Implementation Path**:
1. Introduce `@rainbowatcher/toml-edit-js`
2. Wrap `TomlEdit` utility class
3. Implement incremental configuration updates

---

## 3. UI Interaction Design

### 3.1 Preset Selector

Provide a `PresetQuickSelect` component on the settings page:

1. **Dropdown Selection**: Display all available presets.
2. **Auto-fill**: Automatically fill in Base URL and recommended model after selection.
3. **Manual Override**: Allow users to modify on top of presets.

### 3.2 Configuration State Awareness

LingShu should monitor configuration file changes in real-time:

1. **External Modification**: If user modifies configuration in terminal, LingShu UI should auto-refresh.
2. **Conflict Detection**: If configuration conflict is detected, prompt user to resolve.

---

## 4. Implementation Plan

### 4.1 Foundation Library Preparation
- [ ] Define `ApiProviderPreset` type
- [ ] Write built-in preset list
- [ ] Wrap TOML editing tool

### 4.2 Core Logic Implementation
- [ ] Implement `ClaudeProviderManager`
- [ ] Implement `CodexProviderManager`
- [ ] Implement configuration file read/write and monitoring

### 4.3 UI Implementation
- [ ] Develop `PresetQuickSelect` component
- [ ] Integrate into existing settings page
- [ ] Add multi-language support

---

## 5. Acceptance Criteria

1. **Zero Configuration**: New users only need to enter API Key and select preset to start using.
2. **Lossless Update**: Modifying configuration does not lose original comments.
3. **Real-time Sync**: UI and file state are always consistent.
