/**
 * Claude provider configuration.
 * Used to manage multiple Claude API configurations.
 */
export interface ClaudeProvider {
  id: string;
  name: string;
  baseUrl: string;
  authToken: string;
  /**
   * Claude Code supports both ANTHROPIC_API_KEY and ANTHROPIC_AUTH_TOKEN.
   * This field determines which env key to write (to match zcf behavior).
   */
  authType?: 'api_key' | 'auth_token';
  model?: string;
  smallFastModel?: string;
  defaultSonnetModel?: string;
  defaultOpusModel?: string;
  defaultHaikuModel?: string;
  displayOrder?: number; // Display order for drag-and-drop sorting
  enabled?: boolean; // Whether enabled; default true
}

/**
 * Backup metadata.
 */
export interface ClaudeSettingsBackupInfo {
  /** Filename, e.g. settings_2024-01-15T10-30-45-123Z.json */
  filename: string;
  /** Full path */
  path: string;
  /** Unix timestamp (ms) */
  createdAt: number;
  /** File size (bytes) */
  size: number;
}

/**
 * Env field structure in Claude settings.json.
 */
export interface ClaudeSettingsEnv {
  ANTHROPIC_BASE_URL?: string;
  ANTHROPIC_API_KEY?: string;
  ANTHROPIC_AUTH_TOKEN?: string;
  ANTHROPIC_SMALL_FAST_MODEL?: string;
  ANTHROPIC_DEFAULT_SONNET_MODEL?: string;
  ANTHROPIC_DEFAULT_OPUS_MODEL?: string;
  ANTHROPIC_DEFAULT_HAIKU_MODEL?: string;
  [key: string]: string | undefined;
}

/**
 * Claude settings.json shape (partial).
 */
export interface ClaudeSettings {
  env?: ClaudeSettingsEnv;
  model?: string;
  hooks?: Record<string, unknown>;
  permissions?: Record<string, unknown>;
  [key: string]: unknown;
}
