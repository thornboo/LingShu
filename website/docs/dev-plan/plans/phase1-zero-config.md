---
title: "Phase 1：零配置体验"
sidebar_label: "Phase 1：零配置体验"
---

## 〇、核心设计

**目标**：实现开箱即用的零配置体验，通过智能预设和自动化配置，降低用户的使用门槛。

**关键模块**：
1. **API Provider 预设系统**：内置主流模型服务商配置。
2. **MCP 服务生态**：一键启用常用 MCP 工具。
3. **智能配置管理**：多源配置合并与持久化。

---

## 一、API Provider 预设系统

### 1.1 数据结构设计

在 `src/shared/data/provider-presets.ts` 中定义预设结构：

```typescript
export interface ApiProviderPreset {
  id: string;          // 唯一标识 (如 '302ai-claude')
  name: string;        // 显示名称 (如 '302.AI')
  description: string; // 描述
  type: 'claude' | 'codex' | 'gemini'; // 适用的 Agent 类型
  
  // 基础配置
  baseUrl: string;     // API 端点
  authType: 'header' | 'query' | 'body'; // 认证方式
  authKey: string;     // 认证 Key 名称 (如 'Authorization', 'key')
  
  // 模型列表
  models: {
    id: string;        // 模型 ID
    name: string;      // 显示名称
    contextWindow: number; // 上下文窗口大小
  }[];

  // 帮助信息
  helpUrl: string;     // 获取 Key 的教程链接
}
```

### 1.2 预设列表

灵枢内置以下 Provider 预设：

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
  // GLM (智谱 AI)
  {
    id: 'glm',
    name: '智谱 AI (GLM)',
    // ...
  },
  // ... 其他预设
];
```

---

## 二、配置管理与持久化

### 2.1 写入原生配置

为了保证兼容性，灵枢将配置写入各个 Agent CLI 的原生配置文件中。

**Claude Code**: `~/.claude/settings.json`
**Codex CLI**: `~/.codex/config.toml`
**Gemini CLI**: `~/.gemini/settings.json`

### 2.2 TOML 编辑器封装

针对 Codex CLI 使用的 TOML 格式，灵枢需要封装一个基于 WASM 的 TOML 编辑器，以确保在修改配置时保留用户的原始注释和格式。

**实现路径**：
1. 引入 `@rainbowatcher/toml-edit-js`
2. 封装 `TomlEdit` 工具类
3. 实现配置的增量更新

---

## 三、UI 交互设计

### 3.1 预设选择器

在设置页面提供 `PresetQuickSelect` 组件：

1. **下拉选择**：展示所有可用预设。
2. **自动填充**：选择后自动填入 Base URL 和推荐模型。
3. **手动覆盖**：允许用户在预设基础上修改。

### 3.2 配置状态感知

灵枢应实时监控配置文件的变化：

1. **外部修改**：如果用户在终端修改了配置，灵枢 UI 应自动刷新。
2. **冲突检测**：如果检测到配置冲突，提示用户解决。

---

## 四、实施计划

### 4.1 基础库准备
- [ ] 定义 `ApiProviderPreset` 类型
- [ ] 编写内置预设列表
- [ ] 封装 TOML 编辑工具

### 4.2 核心逻辑实现
- [ ] 实现 `ClaudeProviderManager`
- [ ] 实现 `CodexProviderManager`
- [ ] 实现配置文件的读写与监控

### 4.3 UI 实现
- [ ] 开发 `PresetQuickSelect` 组件
- [ ] 集成到现有设置页面
- [ ] 添加多语言支持

---

## 五、验收标准

1. **零配置**：新用户只需输入 API Key，选择预设即可开始使用。
2. **无损更新**：修改配置不丢失原有注释。
3. **实时同步**：UI 与文件状态始终保持一致。