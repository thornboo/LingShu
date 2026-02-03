import type { ClaudeProvider } from '@shared/types';
import { IPC_CHANNELS } from '@shared/types';
import { type BrowserWindow, ipcMain } from 'electron';
import {
  applyProvider,
  extractProviderFromSettings,
  readClaudeSettings,
  watchClaudeSettings,
} from '../services/claude/ClaudeProviderManager';
import {
  deleteBackup,
  listBackups,
  restoreBackup,
} from '../services/claude/ClaudeSettingsBackupManager';

export function registerClaudeProviderHandlers(): void {
  // Read current Claude settings
  ipcMain.handle(IPC_CHANNELS.CLAUDE_PROVIDER_READ_SETTINGS, () => {
    const settings = readClaudeSettings();
    const extracted = extractProviderFromSettings();
    return { settings, extracted };
  });

  // Apply provider config
  ipcMain.handle(IPC_CHANNELS.CLAUDE_PROVIDER_APPLY, (_, provider: ClaudeProvider) => {
    return applyProvider(provider);
  });

  // List all backups
  ipcMain.handle(IPC_CHANNELS.CLAUDE_PROVIDER_LIST_BACKUPS, () => {
    return listBackups();
  });

  // Restore the specified backup
  ipcMain.handle(IPC_CHANNELS.CLAUDE_PROVIDER_RESTORE_BACKUP, (_, filename: string) => {
    return restoreBackup(filename);
  });

  // Delete the specified backup
  ipcMain.handle(IPC_CHANNELS.CLAUDE_PROVIDER_DELETE_BACKUP, (_, filename: string) => {
    return deleteBackup(filename);
  });
}

/**
 * Initialize provider watcher.
 */
export function initClaudeProviderWatcher(window: BrowserWindow): void {
  watchClaudeSettings(window);
}
