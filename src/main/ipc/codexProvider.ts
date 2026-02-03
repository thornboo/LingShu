import type { CodexProviderApplyInput } from '@shared/types';
import { IPC_CHANNELS } from '@shared/types';
import { type BrowserWindow, ipcMain } from 'electron';
import {
  applyCodexProvider,
  extractProviderFromConfig,
  readCodexConfig,
  watchCodexConfig,
} from '../services/codex/CodexProviderManager';

export function registerCodexProviderHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.CODEX_PROVIDER_READ_CONFIG, () => {
    const config = readCodexConfig();
    const extracted = extractProviderFromConfig();
    return { config, extracted };
  });

  ipcMain.handle(IPC_CHANNELS.CODEX_PROVIDER_APPLY, (_, input: CodexProviderApplyInput) => {
    return applyCodexProvider(input.provider, input.apiKey);
  });
}

export function initCodexProviderWatcher(window: BrowserWindow): void {
  watchCodexConfig(window);
}
