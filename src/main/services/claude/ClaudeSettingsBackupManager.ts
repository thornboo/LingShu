import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { app } from 'electron';

/**
 * Backup metadata.
 */
export interface BackupInfo {
  /** Filename, e.g. settings_2024-01-15T10-30-45-123Z.json */
  filename: string;
  /** Full path */
  path: string;
  /** Unix timestamp (ms) */
  createdAt: number;
  /** File size (bytes) */
  size: number;
}

/** Maximum number of backups */
const MAX_BACKUPS = 10;

/** Backup directory name (stored under LingShu userData and isolated from ~/.claude). */
const BACKUP_DIR_NAME = 'claude-settings-backups';

/** Backup filename prefix */
const BACKUP_PREFIX = 'settings_';

/** Backup filename suffix */
const BACKUP_SUFFIX = '.json';

/**
 * Get Claude config directory path.
 */
function getClaudeConfigDir(): string {
  if (process.env.CLAUDE_CONFIG_DIR) {
    return process.env.CLAUDE_CONFIG_DIR;
  }
  return path.join(os.homedir(), '.claude');
}

/**
 * Get Claude settings.json path.
 */
function getClaudeSettingsPath(): string {
  return path.join(getClaudeConfigDir(), 'settings.json');
}

/**
 * Get the backup directory path.
 * Backups are stored under LingShu's userData directory and fully isolated from ~/.claude.
 * This keeps backups safe even if other tools corrupt ~/.claude.
 */
function getBackupDir(): string {
  return path.join(app.getPath('userData'), BACKUP_DIR_NAME);
}

/**
 * Ensure the backup directory exists.
 */
function ensureBackupDir(): void {
  const backupDir = getBackupDir();
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true, mode: 0o700 });
  }
}

/**
 * Generate a backup filename.
 * Use ISO8601 and replace colons with hyphens for Windows compatibility.
 */
function generateBackupFilename(): string {
  const timestamp = new Date().toISOString().replace(/:/g, '-');
  return `${BACKUP_PREFIX}${timestamp}${BACKUP_SUFFIX}`;
}

/**
 * Parse created time from a backup filename.
 */
function parseBackupTimestamp(filename: string): number | null {
  // settings_2024-01-15T10-30-45-123Z.json
  const match = filename.match(/^settings_(\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}[.-]\d{3}Z)\.json$/);
  if (!match) return null;

  // Restore hyphens back to colons (time portion).
  const isoString = match[1]
    .replace(/T(\d{2})-(\d{2})-(\d{2})/, 'T$1:$2:$3')
    .replace(/-(\d{3}Z)$/, '.$1');

  const date = new Date(isoString);
  return Number.isNaN(date.getTime()) ? null : date.getTime();
}

/**
 * Create a backup of the current settings.json.
 * @returns Backup filename, or null on failure.
 */
export function createBackup(): string | null {
  const settingsPath = getClaudeSettingsPath();

  // If settings.json doesn't exist, there is nothing to back up.
  if (!fs.existsSync(settingsPath)) {
    console.log('[ClaudeSettingsBackupManager] No settings.json to backup');
    return null;
  }

  try {
    ensureBackupDir();

    const content = fs.readFileSync(settingsPath, 'utf-8');
    const filename = generateBackupFilename();
    const backupPath = path.join(getBackupDir(), filename);

    fs.writeFileSync(backupPath, content, { mode: 0o600 });
    console.log(`[ClaudeSettingsBackupManager] Created backup: ${filename}`);

    // Clean up old backups.
    cleanupOldBackups();

    return filename;
  } catch (error) {
    console.error('[ClaudeSettingsBackupManager] Failed to create backup:', error);
    return null;
  }
}

/**
 * List all backups, sorted by created time descending (newest first).
 */
export function listBackups(): BackupInfo[] {
  const backupDir = getBackupDir();

  if (!fs.existsSync(backupDir)) {
    return [];
  }

  try {
    const files = fs.readdirSync(backupDir);
    const backups: BackupInfo[] = [];

    for (const filename of files) {
      if (!filename.startsWith(BACKUP_PREFIX) || !filename.endsWith(BACKUP_SUFFIX)) {
        continue;
      }

      const filePath = path.join(backupDir, filename);
      const createdAt = parseBackupTimestamp(filename);

      if (createdAt === null) {
        continue;
      }

      try {
        const stats = fs.statSync(filePath);
        backups.push({
          filename,
          path: filePath,
          createdAt,
          size: stats.size,
        });
      } catch {
        // Ignore unreadable files.
      }
    }

    // Sort by time (descending).
    backups.sort((a, b) => b.createdAt - a.createdAt);

    return backups;
  } catch (error) {
    console.error('[ClaudeSettingsBackupManager] Failed to list backups:', error);
    return [];
  }
}

/**
 * Restore the specified backup.
 * Before restoring, create a backup of the current config (to allow undo).
 * @param filename Backup filename.
 * @returns Whether it succeeded.
 */
export function restoreBackup(filename: string): boolean {
  const backupPath = path.join(getBackupDir(), filename);
  const settingsPath = getClaudeSettingsPath();

  // Verify the file exists.
  if (!fs.existsSync(backupPath)) {
    console.error(`[ClaudeSettingsBackupManager] Backup not found: ${filename}`);
    return false;
  }

  try {
    // Read backup content and validate JSON.
    const content = fs.readFileSync(backupPath, 'utf-8');
    JSON.parse(content); // Validate JSON.

    // Backup current config before restoring (to allow undo).
    if (fs.existsSync(settingsPath)) {
      createBackup();
    }

    // Ensure directory exists.
    const configDir = getClaudeConfigDir();
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true, mode: 0o700 });
    }

    // Write restored config.
    fs.writeFileSync(settingsPath, content, { mode: 0o600 });
    console.log(`[ClaudeSettingsBackupManager] Restored backup: ${filename}`);

    return true;
  } catch (error) {
    console.error('[ClaudeSettingsBackupManager] Failed to restore backup:', error);
    return false;
  }
}

/**
 * Delete the specified backup.
 * @param filename Backup filename.
 * @returns Whether it succeeded.
 */
export function deleteBackup(filename: string): boolean {
  const backupPath = path.join(getBackupDir(), filename);

  if (!fs.existsSync(backupPath)) {
    return true; // Already deleted; treat as success.
  }

  try {
    fs.unlinkSync(backupPath);
    console.log(`[ClaudeSettingsBackupManager] Deleted backup: ${filename}`);
    return true;
  } catch (error) {
    console.error('[ClaudeSettingsBackupManager] Failed to delete backup:', error);
    return false;
  }
}

/**
 * Clean up old backups, keeping the newest MAX_BACKUPS.
 */
export function cleanupOldBackups(): void {
  const backups = listBackups();

  if (backups.length <= MAX_BACKUPS) {
    return;
  }

  // Delete backups beyond the limit.
  const toDelete = backups.slice(MAX_BACKUPS);
  for (const backup of toDelete) {
    try {
      fs.unlinkSync(backup.path);
      console.log(`[ClaudeSettingsBackupManager] Cleaned up old backup: ${backup.filename}`);
    } catch (error) {
      console.error(
        `[ClaudeSettingsBackupManager] Failed to clean up backup ${backup.filename}:`,
        error
      );
    }
  }
}
