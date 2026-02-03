export type ProviderAuthType = 'api_key' | 'auth_token' | 'none';

export type ProviderTargetTool = 'claude' | 'codex' | 'gemini';

export type ProviderRegion = 'global' | 'china';

/**
 * Provider preset template.
 * Note: This is UI-only helper data; it does not store the actual configuration.
 */
export interface ProviderPreset {
  id: string; // Unique id, e.g. 'anthropic-official'
  /** i18n key (English) */
  name: string; // Display name, e.g. 'Anthropic Official'
  /** i18n key (English) */
  description: string; // Description, e.g. 'Requires overseas network'

  // Prefilled fields
  baseUrl: string; // API base URL
  authTokenPlaceholder?: string; // Token input placeholder, e.g. 'sk-ant-...'

  // Auth type
  authType: ProviderAuthType;

  // Target tool
  targetTool: ProviderTargetTool;

  // Metadata
  region?: ProviderRegion; // Region (used for filtering)
  website?: string; // Website URL (for navigation)
  tags?: string[]; // Tags, e.g. ['official', 'recommended']

  // Default model mapping (optional)
  defaultModels?: {
    sonnet?: string;
    opus?: string;
    haiku?: string;
  };
}
