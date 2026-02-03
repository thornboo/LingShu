import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import type { ClaudeProvider, ClaudeSettings } from '@shared/types';
import { IPC_CHANNELS } from '@shared/types';
import type { BrowserWindow } from 'electron';
import { createBackup } from './ClaudeSettingsBackupManager';

function getClaudeConfigDir(): string {
  if (process.env.CLAUDE_CONFIG_DIR) {
    return process.env.CLAUDE_CONFIG_DIR;
  }
  return path.join(os.homedir(), '.claude');
}

function getClaudeSettingsPath(): string {
  return path.join(getClaudeConfigDir(), 'settings.json');
}

let settingsWatcher: fs.FSWatcher | null = null;
let debounceTimer: NodeJS.Timeout | null = null;
let maxWaitTimer: NodeJS.Timeout | null = null;
let lastProviderSnapshot: string | null = null; // Last provider config snapshot
let lastMtimeMs: number | null = null; // Last file modification time
let lastFileSize: number | null = null; // File size

/**
 * Check whether the provider config has changed.
 */
function hasProviderChanged(extracted: Partial<ClaudeProvider> | null): boolean {
  const currentSnapshot = JSON.stringify(extracted);
  if (currentSnapshot === lastProviderSnapshot) {
    return false;
  }
  lastProviderSnapshot = currentSnapshot;
  return true;
}

/**
 * Watch for changes to ~/.claude/settings.json.
 */
export function watchClaudeSettings(window: BrowserWindow): void {
  // Avoid duplicate watchers.
  if (settingsWatcher) {
    settingsWatcher.close();
  }

  const settingsPath = getClaudeSettingsPath();
  const configDir = getClaudeConfigDir();

  // Ensure the directory exists; otherwise it cannot be watched.
  if (!fs.existsSync(configDir)) {
    try {
      fs.mkdirSync(configDir, { recursive: true, mode: 0o700 });
    } catch (err) {
      console.error('[ClaudeProviderManager] Failed to create config dir for watching:', err);
      return;
    }
  }

  // Initialize snapshot.
  lastProviderSnapshot = JSON.stringify(extractProviderFromSettings());

  // Watch the directory instead of the file, because many editors save by deleting and recreating the file.
  try {
    settingsWatcher = fs.watch(configDir, (eventType, filename) => {
      // On some platforms, filename can be null; handle defensively.
      if (filename && filename === 'settings.json') {
        console.log(`[ClaudeProviderManager] Detected ${filename} change (${eventType})`);

        const processChange = () => {
          // Clean up timers.
          if (debounceTimer) {
            clearTimeout(debounceTimer);
            debounceTimer = null;
          }
          if (maxWaitTimer) {
            clearTimeout(maxWaitTimer);
            maxWaitTimer = null;
          }

          // Check whether the window has been destroyed.
          if (window.isDestroyed()) {
            console.log('[ClaudeProviderManager] Window destroyed, skipping notification');
            return;
          }

          // Check file metadata to avoid unnecessary reads.
          try {
            if (fs.existsSync(settingsPath)) {
              const stats = fs.statSync(settingsPath);
              const currentMtime = stats.mtimeMs;
              const currentSize = stats.size;

              // If the file did not change (same mtime and size), skip.
              if (
                lastMtimeMs !== null &&
                lastFileSize !== null &&
                currentMtime === lastMtimeMs &&
                currentSize === lastFileSize
              ) {
                console.log('[ClaudeProviderManager] File metadata unchanged, skipping read');
                return;
              }

              lastMtimeMs = currentMtime;
              lastFileSize = currentSize;
            }
          } catch (err) {
            console.warn('[ClaudeProviderManager] Failed to check file stats:', err);
          }

          // Read updated settings.
          try {
            const settings = readClaudeSettings();
            const extracted = extractProviderFromSettings();

            // Only notify the frontend when the provider config actually changes.
            if (hasProviderChanged(extracted)) {
              console.log('[ClaudeProviderManager] Provider config changed, notifying frontend');
              window.webContents.send(IPC_CHANNELS.CLAUDE_PROVIDER_SETTINGS_CHANGED, {
                settings,
                extracted,
              });
            } else {
              console.log(
                '[ClaudeProviderManager] Provider config unchanged, skipping notification'
              );
            }
          } catch (err) {
            console.warn('[ClaudeProviderManager] Failed to read settings after change:', err);
          }
        };

        // Debounce: coalesce multiple events in a short time window.
        if (debounceTimer) {
          clearTimeout(debounceTimer);
        }

        // If no max-wait timer is running, start one.
        if (!maxWaitTimer) {
          maxWaitTimer = setTimeout(() => {
            processChange();
          }, 2000); // Max wait: 2 seconds
        }

        debounceTimer = setTimeout(() => {
          processChange();
        }, 400); // 400ms debounce delay
      }
    });

    // Listen for watcher error events.
    settingsWatcher.on('error', (err) => {
      console.error('[ClaudeProviderManager] Watcher error:', err);
    });

    console.log(`[ClaudeProviderManager] Started watching ${settingsPath}`);
  } catch (err) {
    console.error('[ClaudeProviderManager] Failed to start watcher:', err);
  }
}

/**
 * Stop watching.
 */
export function unwatchClaudeSettings(): void {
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
  lastProviderSnapshot = null;
  lastMtimeMs = null;
  lastFileSize = null;
}

/**
 * Read ~/.claude/settings.json.
 */
export function readClaudeSettings(): ClaudeSettings | null {
  try {
    const settingsPath = getClaudeSettingsPath();
    if (!fs.existsSync(settingsPath)) {
      return null;
    }
    const content = fs.readFileSync(settingsPath, 'utf-8');
    return JSON.parse(content) as ClaudeSettings;
  } catch (error) {
    console.error('[ClaudeProviderManager] Failed to read settings:', error);
    return null;
  }
}

/**
 * Extract provider-related fields from the current settings.json.
 * Used for config matching and the "save as new config" feature.
 * Note: Do not extract model and smallFastModel because users may temporarily switch models and mutate these fields.
 */
export function extractProviderFromSettings(): Partial<ClaudeProvider> | null {
  const settings = readClaudeSettings();
  const env = settings?.env;
  if (!env) {
    return null;
  }

  const baseUrl = env.ANTHROPIC_BASE_URL?.trim();
  const authTokenFromAuthToken = env.ANTHROPIC_AUTH_TOKEN?.trim();
  const authTokenFromApiKey = env.ANTHROPIC_API_KEY?.trim();

  let authType: ClaudeProvider['authType'] | undefined;
  let authToken: string | undefined;
  if (authTokenFromAuthToken) {
    authType = 'auth_token';
    authToken = authTokenFromAuthToken;
  } else if (authTokenFromApiKey) {
    authType = 'api_key';
    authToken = authTokenFromApiKey;
  }

  // Return only when provider-related fields exist (avoid false positives).
  if (!baseUrl && !authToken) {
    return null;
  }

  return {
    baseUrl: baseUrl || 'https://api.anthropic.com',
    authToken,
    authType,
    defaultSonnetModel: env.ANTHROPIC_DEFAULT_SONNET_MODEL,
    defaultOpusModel: env.ANTHROPIC_DEFAULT_OPUS_MODEL,
    defaultHaikuModel: env.ANTHROPIC_DEFAULT_HAIKU_MODEL,
  };
}

/**
 * Apply provider config to ~/.claude/settings.json.
 * Only update provider-related fields and preserve the rest.
 */
export function applyProvider(provider: ClaudeProvider): boolean {
  try {
    // Create a backup before modifying.
    createBackup();

    const settingsPath = getClaudeSettingsPath();
    let settings: ClaudeSettings = {};

    // Read existing settings.
    if (fs.existsSync(settingsPath)) {
      const content = fs.readFileSync(settingsPath, 'utf-8');
      settings = JSON.parse(content);
    }

    // Preserve non-provider fields in the existing env.
    const existingEnv = { ...(settings.env ?? {}) };

    // Prefer provider.authType; otherwise keep the key currently used in the file (avoid writing incompatible fields).
    const inferredAuthType: NonNullable<ClaudeProvider['authType']> =
      provider.authType ?? (existingEnv.ANTHROPIC_AUTH_TOKEN ? 'auth_token' : 'api_key');

    // First, clear all provider-related fields (avoid leftovers).
    delete existingEnv.ANTHROPIC_BASE_URL;
    delete existingEnv.ANTHROPIC_API_KEY;
    delete existingEnv.ANTHROPIC_AUTH_TOKEN;
    delete existingEnv.ANTHROPIC_SMALL_FAST_MODEL;
    delete existingEnv.ANTHROPIC_DEFAULT_SONNET_MODEL;
    delete existingEnv.ANTHROPIC_DEFAULT_OPUS_MODEL;
    delete existingEnv.ANTHROPIC_DEFAULT_HAIKU_MODEL;

    // Build provider env fields.
    const providerEnv: Record<string, string> = {
      ANTHROPIC_BASE_URL: provider.baseUrl,
      ...(inferredAuthType === 'auth_token'
        ? { ANTHROPIC_AUTH_TOKEN: provider.authToken }
        : { ANTHROPIC_API_KEY: provider.authToken }),
    };

    // Optional fields.
    if (provider.smallFastModel) {
      providerEnv.ANTHROPIC_SMALL_FAST_MODEL = provider.smallFastModel;
    }
    if (provider.defaultSonnetModel) {
      providerEnv.ANTHROPIC_DEFAULT_SONNET_MODEL = provider.defaultSonnetModel;
    }
    if (provider.defaultOpusModel) {
      providerEnv.ANTHROPIC_DEFAULT_OPUS_MODEL = provider.defaultOpusModel;
    }
    if (provider.defaultHaikuModel) {
      providerEnv.ANTHROPIC_DEFAULT_HAIKU_MODEL = provider.defaultHaikuModel;
    }

    // Merge env (provider fields override existing values).
    settings.env = { ...existingEnv, ...providerEnv };

    // Set/clear the model field.
    if (provider.model) {
      settings.model = provider.model;
    } else {
      delete settings.model;
    }

    // Ensure the config directory exists.
    const configDir = getClaudeConfigDir();
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true, mode: 0o700 });
    }

    // Write settings.
    fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2), {
      mode: 0o600,
    });

    console.log(`[ClaudeProviderManager] Applied provider: ${provider.name}`);
    return true;
  } catch (error) {
    console.error('[ClaudeProviderManager] Failed to apply provider:', error);
    return false;
  }
}
