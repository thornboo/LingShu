import type { ProviderPreset, ProviderRegion, ProviderTargetTool } from '../types';

/**
 * Provider preset list.
 * Note: This is a UI template and does not store the actual configuration.
 * All configuration is still written to each tool's native config file.
 */
export const PROVIDER_PRESETS: ProviderPreset[] = [
  // === Claude Code Presets ===
  {
    id: 'anthropic-official',
    name: 'Anthropic Official',
    description: 'Requires overseas network',
    baseUrl: 'https://api.anthropic.com',
    authTokenPlaceholder: 'sk-ant-...',
    authType: 'api_key',
    targetTool: 'claude',
    region: 'global',
    website: 'https://console.anthropic.com/settings/keys',
    tags: ['official'],
  },
  {
    id: '302ai-claude',
    name: '302.AI',
    description: 'Available in China, pay as you go',
    baseUrl: 'https://api.302.ai/cc',
    authTokenPlaceholder: 'sk-...',
    authType: 'api_key',
    targetTool: 'claude',
    region: 'china',
    website: 'https://302.ai/',
    tags: ['china', 'recommended'],
  },
  {
    id: 'packycode-claude',
    name: 'PackyCode',
    description: 'PackyCode API service',
    baseUrl: 'https://www.packyapi.com',
    authTokenPlaceholder: 'sk-...',
    authType: 'auth_token',
    targetTool: 'claude',
    region: 'china',
    website: 'https://www.packyapi.com/',
    tags: ['china'],
  },
  {
    id: 'glm-claude',
    name: 'GLM (BigModel)',
    description: 'BigModel Anthropic-compatible API',
    baseUrl: 'https://open.bigmodel.cn/api/anthropic',
    authTokenPlaceholder: 'your-api-key',
    authType: 'auth_token',
    targetTool: 'claude',
    region: 'china',
    website: 'https://open.bigmodel.cn/',
    tags: ['china'],
  },
  {
    id: 'minimax-claude',
    name: 'MiniMax',
    description: 'MiniMax Anthropic-compatible API',
    baseUrl: 'https://api.minimaxi.com/anthropic',
    authTokenPlaceholder: 'your-api-key',
    authType: 'auth_token',
    targetTool: 'claude',
    region: 'china',
    website: 'https://www.minimaxi.com/',
    tags: ['china'],
    defaultModels: {
      sonnet: 'MiniMax-M2',
      opus: 'MiniMax-M2',
    },
  },
  {
    id: 'kimi-claude',
    name: 'Kimi (Moonshot)',
    description: 'Kimi model API service',
    baseUrl: 'https://api.kimi.com/coding/',
    authTokenPlaceholder: 'your-api-key',
    authType: 'auth_token',
    targetTool: 'claude',
    region: 'china',
    website: 'https://kimi.moonshot.cn/',
    tags: ['china'],
  },
  {
    id: 'openrouter-claude',
    name: 'OpenRouter',
    description: 'Multi-model aggregation platform',
    baseUrl: 'https://openrouter.ai/api/v1',
    authTokenPlaceholder: 'sk-or-...',
    authType: 'api_key',
    targetTool: 'claude',
    region: 'global',
    website: 'https://openrouter.ai/keys',
    tags: ['aggregator'],
  },
  {
    id: 'siliconflow-claude',
    name: 'SiliconFlow',
    description: 'Available in China, supports multiple models',
    baseUrl: 'https://api.siliconflow.cn/v1',
    authTokenPlaceholder: 'sk-...',
    authType: 'api_key',
    targetTool: 'claude',
    region: 'china',
    website: 'https://cloud.siliconflow.cn/',
    tags: ['china'],
  },

  // === Codex CLI Presets ===
  {
    id: 'openai-official',
    name: 'OpenAI Official',
    description: 'Requires overseas network',
    baseUrl: 'https://api.openai.com/v1',
    authTokenPlaceholder: 'sk-...',
    authType: 'api_key',
    targetTool: 'codex',
    region: 'global',
    website: 'https://platform.openai.com/api-keys',
    tags: ['official'],
  },
  {
    id: '302ai-codex',
    name: '302.AI',
    description: 'Available in China, pay as you go',
    baseUrl: 'https://api.302.ai/v1',
    authTokenPlaceholder: 'sk-...',
    authType: 'api_key',
    targetTool: 'codex',
    region: 'china',
    website: 'https://302.ai/',
    tags: ['china', 'recommended'],
  },
  {
    id: 'packycode-codex',
    name: 'PackyCode',
    description: 'PackyCode API service',
    baseUrl: 'https://www.packyapi.com/v1',
    authTokenPlaceholder: 'sk-...',
    authType: 'api_key',
    targetTool: 'codex',
    region: 'china',
    website: 'https://www.packyapi.com/',
    tags: ['china'],
  },

  // === Gemini CLI Presets ===
  {
    id: 'google-official',
    name: 'Google Official',
    description: 'Requires overseas network',
    baseUrl: 'https://generativelanguage.googleapis.com',
    authTokenPlaceholder: 'AIza...',
    authType: 'api_key',
    targetTool: 'gemini',
    region: 'global',
    website: 'https://aistudio.google.com/app/apikey',
    tags: ['official'],
  },

  // === Local Deployment (Generic) ===
  {
    id: 'ollama',
    name: 'Ollama (Local)',
    description: 'Run locally, no API Key needed',
    baseUrl: 'http://localhost:11434/v1',
    authType: 'none',
    targetTool: 'claude',
    region: 'global',
    website: 'https://ollama.ai/',
    tags: ['local', 'free'],
  },
  {
    id: 'lmstudio',
    name: 'LM Studio (Local)',
    description: 'Run locally, no API Key needed',
    baseUrl: 'http://localhost:1234/v1',
    authType: 'none',
    targetTool: 'claude',
    region: 'global',
    website: 'https://lmstudio.ai/',
    tags: ['local', 'free'],
  },
];

export function getPresetsByTool(tool: ProviderTargetTool): ProviderPreset[] {
  return PROVIDER_PRESETS.filter((p) => p.targetTool === tool);
}

export function getPresetsByRegion(region: ProviderRegion | 'all'): ProviderPreset[] {
  if (region === 'all') return PROVIDER_PRESETS;
  // By default, treat "global" as globally available.
  return PROVIDER_PRESETS.filter((p) => p.region === region || p.region === 'global');
}

export function getPresetById(id: string): ProviderPreset | undefined {
  return PROVIDER_PRESETS.find((p) => p.id === id);
}
