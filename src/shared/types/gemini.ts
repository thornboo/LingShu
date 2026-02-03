/**
 * Gemini CLI provider configuration.
 *
 * Corresponds to the apiKey / apiBaseUrl fields in ~/.gemini/settings.json.
 */
export interface GeminiProvider {
  name: string;
  apiKey: string;
  baseUrl?: string;
}

/**
 * ~/.gemini/settings.json shape (partial).
 */
export interface GeminiSettings {
  apiKey?: string;
  apiBaseUrl?: string;
  [key: string]: unknown;
}
