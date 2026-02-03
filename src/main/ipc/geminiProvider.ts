import type { GeminiProvider } from '@shared/types';
import { IPC_CHANNELS } from '@shared/types';
import { type BrowserWindow, ipcMain } from 'electron';
import {
  applyGeminiProvider,
  readGeminiSettings,
  watchGeminiSettings,
} from '../services/gemini/GeminiProviderManager';

export function registerGeminiProviderHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.GEMINI_PROVIDER_READ_SETTINGS, () => {
    const settings = readGeminiSettings();
    return { settings };
  });

  ipcMain.handle(IPC_CHANNELS.GEMINI_PROVIDER_APPLY, (_, provider: GeminiProvider) => {
    return applyGeminiProvider(provider);
  });
}

export function initGeminiProviderWatcher(window: BrowserWindow): void {
  watchGeminiSettings(window);
}
