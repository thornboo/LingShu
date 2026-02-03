import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import type { GeminiProvider, GeminiSettings } from '@shared/types';
import { IPC_CHANNELS } from '@shared/types';
import type { BrowserWindow } from 'electron';

function getGeminiConfigDir(): string {
  // Allow redirecting to a temporary directory during development/testing to avoid polluting the real config.
  if (process.env.GEMINI_CONFIG_DIR) {
    return process.env.GEMINI_CONFIG_DIR;
  }
  return path.join(os.homedir(), '.gemini');
}

function getGeminiConfigPath(): string {
  return path.join(getGeminiConfigDir(), 'settings.json');
}

let settingsWatcher: fs.FSWatcher | null = null;
let debounceTimer: NodeJS.Timeout | null = null;
let maxWaitTimer: NodeJS.Timeout | null = null;
let lastSnapshot: string | null = null;

function hasSnapshotChanged(payload: { settings: GeminiSettings | null }): boolean {
  const snapshot = JSON.stringify(payload);
  if (snapshot === lastSnapshot) {
    return false;
  }
  lastSnapshot = snapshot;
  return true;
}

export function watchGeminiSettings(window: BrowserWindow): void {
  if (settingsWatcher) {
    settingsWatcher.close();
  }

  const configDir = getGeminiConfigDir();
  const settingsPath = getGeminiConfigPath();

  if (!fs.existsSync(configDir)) {
    try {
      fs.mkdirSync(configDir, { recursive: true, mode: 0o700 });
    } catch (err) {
      console.error('[GeminiProviderManager] Failed to create config dir for watching:', err);
      return;
    }
  }

  lastSnapshot = JSON.stringify({ settings: readGeminiSettings() });

  try {
    settingsWatcher = fs.watch(configDir, (eventType, filename) => {
      if (filename && filename !== 'settings.json') {
        return;
      }

      console.log(
        `[GeminiProviderManager] Detected ${filename ?? '(unknown)'} change (${eventType})`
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
          console.log('[GeminiProviderManager] Window destroyed, skipping notification');
          return;
        }

        const payload = { settings: readGeminiSettings() };
        if (hasSnapshotChanged(payload)) {
          window.webContents.send(IPC_CHANNELS.GEMINI_PROVIDER_SETTINGS_CHANGED, payload);
        }
      };

      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      if (!maxWaitTimer) {
        maxWaitTimer = setTimeout(() => processChange(), 2000);
      }
      debounceTimer = setTimeout(() => processChange(), 400);
    });

    settingsWatcher.on('error', (err) => {
      console.error('[GeminiProviderManager] Watcher error:', err);
    });

    console.log(`[GeminiProviderManager] Started watching ${settingsPath}`);
  } catch (err) {
    console.error('[GeminiProviderManager] Failed to start watcher:', err);
  }
}

export function unwatchGeminiSettings(): void {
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

export function readGeminiSettings(): GeminiSettings | null {
  try {
    const configPath = getGeminiConfigPath();
    if (!fs.existsSync(configPath)) {
      return null;
    }

    const content = fs.readFileSync(configPath, 'utf-8');
    return JSON.parse(content) as GeminiSettings;
  } catch (error) {
    console.error('[GeminiProviderManager] Failed to read settings:', error);
    return null;
  }
}

/**
 * Apply provider config to ~/.gemini/settings.json.
 * Only update apiKey / apiBaseUrl and preserve other settings.
 */
export function applyGeminiProvider(provider: GeminiProvider): boolean {
  try {
    const configPath = getGeminiConfigPath();
    let settings: GeminiSettings = {};

    if (fs.existsSync(configPath)) {
      const content = fs.readFileSync(configPath, 'utf-8');
      settings = JSON.parse(content) as GeminiSettings;
    }

    settings.apiKey = provider.apiKey;

    if (provider.baseUrl?.trim()) {
      settings.apiBaseUrl = provider.baseUrl.trim();
    }

    const configDir = getGeminiConfigDir();
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true, mode: 0o700 });
    }

    fs.writeFileSync(configPath, `${JSON.stringify(settings, null, 2)}\n`, { mode: 0o600 });
    console.log(`[GeminiProviderManager] Applied provider: ${provider.name}`);
    return true;
  } catch (error) {
    console.error('[GeminiProviderManager] Failed to apply provider:', error);
    return false;
  }
}
