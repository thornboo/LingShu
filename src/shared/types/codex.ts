/**
 * Codex CLI provider configuration.
 *
 * Corresponds to the [model_providers.<id>] section in ~/.codex/config.toml.
 * Note: API keys are not stored in TOML; they are written to ~/.codex/auth.json.
 */
export interface CodexProvider {
  /** Provider id (used for model_provider and [model_providers.<id>]) */
  id: string;
  /** Display name in UI */
  name: string;
  /** API base URL (writes to base_url) */
  baseUrl: string;
  /** Currently Codex only supports responses */
  wireApi?: 'responses';
  /** auth.json key, corresponds to temp_env_key */
  tempEnvKey?: string;
  /** Whether to use OpenAI-compatible auth (default true) */
  requiresOpenaiAuth?: boolean;
  /** Optional: default model for this provider */
  model?: string;
}

export interface CodexProviderApplyInput {
  provider: CodexProvider;
  apiKey: string;
}

/**
 * Parsed ~/.codex/config.toml shape (partial).
 */
export interface CodexConfigToml {
  model?: string;
  model_provider?: string;
  model_providers?: Record<
    string,
    {
      name?: string;
      base_url?: string;
      wire_api?: string;
      temp_env_key?: string;
      requires_openai_auth?: boolean;
      model?: string;
      [key: string]: unknown;
    }
  >;
  mcp_servers?: Record<string, unknown>;
  [key: string]: unknown;
}
