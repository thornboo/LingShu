import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import type { CodexConfigToml, CodexProvider } from '@shared/types';
import { IPC_CHANNELS } from '@shared/types';
import type { BrowserWindow } from 'electron';
import { editToml, parseToml } from '../../utils/toml-edit';

function getCodexConfigDir(): string {
  // Allow redirecting to a temporary directory during development/testing to avoid polluting the real config.
  if (process.env.CODEX_CONFIG_DIR) {
    return process.env.CODEX_CONFIG_DIR;
  }
  return path.join(os.homedir(), '.codex');
}

function getCodexConfigPath(): string {
  return path.join(getCodexConfigDir(), 'config.toml');
}

function getCodexAuthPath(): string {
  return path.join(getCodexConfigDir(), 'auth.json');
}

function deriveTempEnvKey(providerId: string): string {
  return `${providerId.toUpperCase().replace(/-/g, '_')}_API_KEY`;
}

/**
 * Only update top-level TOML fields (model / model_provider) and preserve the user's original formatting/comments as much as possible.
 */
function updateTopLevelTomlField(
  content: string,
  field: string,
  value: string | null,
  options: { commented?: boolean } = {}
): string {
  // Handle empty content
  if (!content) {
    if (value === null) {
      return '';
    }
    const commentPrefix = options.commented ? '# ' : '';
    return `${commentPrefix}${field} = "${value}"\n`;
  }

  // Find the first [section] to determine top-level boundary
  const firstSectionMatch = content.match(/^\[/m);
  const topLevelEnd = firstSectionMatch?.index ?? content.length;

  // Split content into top-level area and rest (sections)
  let topLevel = content.slice(0, topLevelEnd);
  const rest = content.slice(topLevelEnd);

  // Support inline comments like: field = "value" # comment
  // Also support commented-out fields like: # model_provider = "value"
  const fieldRegex = new RegExp(`^(#\\s*)?${field}\\s*=\\s*["'][^"']*["'][ \\t]*(?:#.*)?$`, 'm');
  const existingMatch = topLevel.match(fieldRegex);

  if (value === null) {
    // Remove the field entirely
    if (existingMatch) {
      topLevel = topLevel.replace(fieldRegex, '').replace(/\n{2,}/g, '\n\n');
    }
  } else {
    const commentPrefix = options.commented ? '# ' : '';
    const newLine = `${commentPrefix}${field} = "${value}"`;

    if (existingMatch) {
      // Update existing field
      topLevel = topLevel.replace(fieldRegex, newLine);
    } else {
      // Add new field at end of top-level area
      topLevel = `${topLevel.trimEnd()}\n${newLine}\n`;
    }
  }

  // Ensure proper spacing before sections
  if (rest.length > 0 && !topLevel.endsWith('\n\n')) {
    topLevel = `${topLevel.trimEnd()}\n\n`;
  }

  return topLevel + rest;
}

function extractTopLevelStringField(content: string, field: string): string | null {
  if (!content.trim()) return null;

  const firstSectionMatch = content.match(/^\[/m);
  const topLevel = content.slice(0, firstSectionMatch?.index ?? content.length);

  const match = topLevel.match(new RegExp(`^\\s*${field}\\s*=\\s*["']([^"']+)["']`, 'm'));
  return match?.[1]?.trim() ?? null;
}

let settingsWatcher: fs.FSWatcher | null = null;
let debounceTimer: NodeJS.Timeout | null = null;
let maxWaitTimer: NodeJS.Timeout | null = null;
let lastSnapshot: string | null = null;

function hasSnapshotChanged(payload: {
  config: CodexConfigToml | null;
  extracted: Partial<CodexProvider> | null;
}): boolean {
  const snapshot = JSON.stringify(payload);
  if (snapshot === lastSnapshot) {
    return false;
  }
  lastSnapshot = snapshot;
  return true;
}

export function watchCodexConfig(window: BrowserWindow): void {
  if (settingsWatcher) {
    settingsWatcher.close();
  }

  const configDir = getCodexConfigDir();
  const configPath = getCodexConfigPath();
  const authPath = getCodexAuthPath();

  if (!fs.existsSync(configDir)) {
    try {
      fs.mkdirSync(configDir, { recursive: true, mode: 0o700 });
    } catch (err) {
      console.error('[CodexProviderManager] Failed to create config dir for watching:', err);
      return;
    }
  }

  // Initialize snapshot (avoid pushing immediately on startup).
  lastSnapshot = JSON.stringify({
    config: readCodexConfig(),
    extracted: extractProviderFromConfig(),
  });

  try {
    settingsWatcher = fs.watch(configDir, (eventType, filename) => {
      if (filename && filename !== 'config.toml' && filename !== 'auth.json') {
        return;
      }

      console.log(
        `[CodexProviderManager] Detected ${filename ?? '(unknown)'} change (${eventType})`
      );

      const processChange = () => {
        if (debounceTimer) {
          clearTimeout(debounceTimer);
          debounceTimer = null;
        }
        if (maxWaitTimer) {
          clearTimeout(maxWaitTimer);
          maxWaitTimer = null;
        }

        if (window.isDestroyed()) {
          console.log('[CodexProviderManager] Window destroyed, skipping notification');
          return;
        }

        // Read and notify (only when content changes).
        const payload = {
          config: readCodexConfig(),
          extracted: extractProviderFromConfig(),
        };
        if (hasSnapshotChanged(payload)) {
          window.webContents.send(IPC_CHANNELS.CODEX_PROVIDER_CONFIG_CHANGED, payload);
        }
      };

      // Debounce: coalesce multiple events in a short time window.
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      if (!maxWaitTimer) {
        maxWaitTimer = setTimeout(() => processChange(), 2000);
      }
      debounceTimer = setTimeout(() => processChange(), 400);
    });

    settingsWatcher.on('error', (err) => {
      console.error('[CodexProviderManager] Watcher error:', err);
    });

    console.log(`[CodexProviderManager] Started watching ${configPath} and ${authPath}`);
  } catch (err) {
    console.error('[CodexProviderManager] Failed to start watcher:', err);
  }
}

export function unwatchCodexConfig(): void {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  if (maxWaitTimer) {
    clearTimeout(maxWaitTimer);
    maxWaitTimer = null;
  }
  if (settingsWatcher) {
    settingsWatcher.close();
    settingsWatcher = null;
  }
  lastSnapshot = null;
}

export function readCodexConfig(): CodexConfigToml | null {
  try {
    const configPath = getCodexConfigPath();
    if (!fs.existsSync(configPath)) {
      return null;
    }

    const content = fs.readFileSync(configPath, 'utf-8');
    return parseToml<CodexConfigToml>(content);
  } catch (error) {
    console.error('[CodexProviderManager] Failed to read config:', error);
    return null;
  }
}

export function extractProviderFromConfig(): Partial<CodexProvider> | null {
  const configPath = getCodexConfigPath();
  if (!fs.existsSync(configPath)) return null;

  let content = '';
  try {
    content = fs.readFileSync(configPath, 'utf-8');
  } catch {
    return null;
  }

  const modelProvider = extractTopLevelStringField(content, 'model_provider')?.trim();
  const model = extractTopLevelStringField(content, 'model')?.trim();

  if (!modelProvider) {
    return null;
  }

  let parsed: CodexConfigToml | null = null;
  try {
    parsed = parseToml<CodexConfigToml>(content);
  } catch {
    parsed = null;
  }

  const section = parsed?.model_providers?.[modelProvider];

  return {
    id: modelProvider,
    name: (typeof section?.name === 'string' && section.name.trim()) || modelProvider,
    baseUrl: (typeof section?.base_url === 'string' && section.base_url.trim()) || '',
    wireApi: section?.wire_api === 'responses' ? 'responses' : undefined,
    tempEnvKey: typeof section?.temp_env_key === 'string' ? section.temp_env_key : undefined,
    requiresOpenaiAuth:
      typeof section?.requires_openai_auth === 'boolean' ? section.requires_openai_auth : undefined,
    model: typeof section?.model === 'string' ? section.model : model || undefined,
  };
}

/**
 * Apply provider config to ~/.codex/config.toml and ~/.codex/auth.json.
 * - config.toml: set model / model_provider and upsert [model_providers.<id>]
 * - auth.json: write the key for temp_env_key and mirror OPENAI_API_KEY to the active provider key
 */
export function applyCodexProvider(provider: CodexProvider, apiKey: string): boolean {
  try {
    const configDir = getCodexConfigDir();
    const configPath = getCodexConfigPath();
    const authPath = getCodexAuthPath();

    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true, mode: 0o700 });
    }

    let content = '';
    if (fs.existsSync(configPath)) {
      content = fs.readFileSync(configPath, 'utf-8');
    } else {
      content = '# Codex CLI Configuration\n# Generated by LingShu\n\n';
    }

    const tempEnvKey = (provider.tempEnvKey?.trim() || deriveTempEnvKey(provider.id)).trim();
    const wireApi: NonNullable<CodexProvider['wireApi']> = provider.wireApi ?? 'responses';
    const requiresOpenaiAuth = provider.requiresOpenaiAuth ?? true;

    // Choose target model: prefer provider.model, then keep existing top-level model, otherwise use gpt-5.2.
    const existingModel = extractTopLevelStringField(content, 'model');
    const targetModel = (provider.model?.trim() || existingModel?.trim() || 'gpt-5.2').trim();

    content = updateTopLevelTomlField(content, 'model', targetModel);
    content = updateTopLevelTomlField(content, 'model_provider', provider.id, { commented: false });

    const basePath = `model_providers.${provider.id}`;
    content = editToml(content, `${basePath}.name`, provider.name);
    content = editToml(content, `${basePath}.base_url`, provider.baseUrl);
    content = editToml(content, `${basePath}.wire_api`, wireApi);
    content = editToml(content, `${basePath}.temp_env_key`, tempEnvKey);
    content = editToml(content, `${basePath}.requires_openai_auth`, requiresOpenaiAuth);

    if (provider.model?.trim()) {
      content = editToml(content, `${basePath}.model`, provider.model.trim());
    }

    fs.writeFileSync(configPath, content, { mode: 0o600 });

    // Write auth.json (merge instead of overwrite).
    let authData: Record<string, unknown> = {};
    if (fs.existsSync(authPath)) {
      try {
        authData = JSON.parse(fs.readFileSync(authPath, 'utf-8')) as Record<string, unknown>;
      } catch {
        authData = {};
      }
    }

    const merged: Record<string, unknown> = { ...authData };
    merged[tempEnvKey] = apiKey;
    // Keep OPENAI_API_KEY representing the currently active provider for the Codex/plugins ecosystem.
    merged.OPENAI_API_KEY = apiKey;

    fs.writeFileSync(authPath, `${JSON.stringify(merged, null, 2)}\n`, { mode: 0o600 });

    console.log(`[CodexProviderManager] Applied provider: ${provider.name}`);
    return true;
  } catch (error) {
    console.error('[CodexProviderManager] Failed to apply provider:', error);
    return false;
  }
}
