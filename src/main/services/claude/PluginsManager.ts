import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import type { AvailablePlugin, InstalledPlugin, Plugin, PluginMarketplace } from '@shared/types';
import { execInPty } from '../../utils/shell';

function getPluginsDir(): string {
  return path.join(os.homedir(), '.claude', 'plugins');
}

function getSettingsPath(): string {
  return path.join(os.homedir(), '.claude', 'settings.json');
}

function getInstalledPluginsPath(): string {
  return path.join(getPluginsDir(), 'installed_plugins.json');
}

function getKnownMarketplacesPath(): string {
  return path.join(getPluginsDir(), 'known_marketplaces.json');
}

interface InstalledPluginsJson {
  version: number;
  plugins: Record<string, InstalledPlugin[]>;
}

interface ClaudeSettings {
  enabledPlugins?: Record<string, boolean>;
  [key: string]: unknown;
}

/**
 * Read installed plugins.
 */
function readInstalledPlugins(): InstalledPluginsJson {
  try {
    const filePath = getInstalledPluginsPath();
    if (!fs.existsSync(filePath)) {
      return { version: 2, plugins: {} };
    }
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content) as InstalledPluginsJson;
  } catch (error) {
    console.error('[PluginsManager] Failed to read installed_plugins.json:', error);
    return { version: 2, plugins: {} };
  }
}

/**
 * Read Claude settings.
 */
function readSettings(): ClaudeSettings {
  try {
    const filePath = getSettingsPath();
    if (!fs.existsSync(filePath)) {
      return {};
    }
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content) as ClaudeSettings;
  } catch (error) {
    console.error('[PluginsManager] Failed to read settings.json:', error);
    return {};
  }
}

/**
 * Write Claude settings.
 */
function writeSettings(data: ClaudeSettings): boolean {
  try {
    const filePath = getSettingsPath();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), { mode: 0o600 });
    return true;
  } catch (error) {
    console.error('[PluginsManager] Failed to write settings.json:', error);
    return false;
  }
}

/**
 * Get all plugins.
 */
export function getPlugins(): Plugin[] {
  const installed = readInstalledPlugins();
  const settings = readSettings();
  const enabledPlugins = settings.enabledPlugins ?? {};

  const plugins: Plugin[] = [];

  for (const [pluginId, installations] of Object.entries(installed.plugins)) {
    // Use the first installation (usually user scope).
    const installation = installations[0];
    if (!installation) continue;

    // Parse plugin ID: name@marketplace.
    const [name, marketplace] = pluginId.split('@');

    plugins.push({
      id: pluginId,
      name: name ?? pluginId,
      marketplace: marketplace ?? 'unknown',
      version: installation.version,
      installPath: installation.installPath,
      enabled: enabledPlugins[pluginId] ?? false,
      installedAt: installation.installedAt,
      lastUpdated: installation.lastUpdated,
    });
  }

  return plugins;
}

/**
 * Set plugin enabled state.
 */
export function setPluginEnabled(pluginId: string, enabled: boolean): boolean {
  const settings = readSettings();

  if (!settings.enabledPlugins) {
    settings.enabledPlugins = {};
  }

  settings.enabledPlugins[pluginId] = enabled;

  const success = writeSettings(settings);

  if (success) {
    console.log(`[PluginsManager] Plugin ${pluginId} ${enabled ? 'enabled' : 'disabled'}`);
  }

  return success;
}

/**
 * Get enabled plugin states.
 */
export function getEnabledPlugins(): Record<string, boolean> {
  const settings = readSettings();
  return settings.enabledPlugins ?? {};
}

interface KnownMarketplacesJson {
  [name: string]: {
    source: {
      source: string;
      repo: string;
    };
    installLocation: string;
    lastUpdated: string;
  };
}

/**
 * Read known marketplaces.
 */
function readKnownMarketplaces(): KnownMarketplacesJson {
  try {
    const filePath = getKnownMarketplacesPath();
    if (!fs.existsSync(filePath)) {
      return {};
    }
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content) as KnownMarketplacesJson;
  } catch (error) {
    console.error('[PluginsManager] Failed to read known_marketplaces.json:', error);
    return {};
  }
}

/**
 * Get all marketplaces.
 */
export function getMarketplaces(): PluginMarketplace[] {
  const known = readKnownMarketplaces();

  return Object.entries(known).map(([name, data]) => ({
    name,
    repo: data.source.repo,
    installLocation: data.installLocation,
    lastUpdated: data.lastUpdated,
  }));
}

/**
 * Add a marketplace (via Claude CLI).
 */
export async function addMarketplace(source: string): Promise<boolean> {
  try {
    const cmd = `claude plugin marketplace add "${source}"`;
    console.log(`[PluginsManager] Running: ${cmd}`);
    const stdout = await execInPty(cmd);

    if (stdout) console.log(`[PluginsManager] ${stdout}`);

    console.log(`[PluginsManager] Marketplace added: ${source}`);
    return true;
  } catch (error) {
    console.error('[PluginsManager] Failed to add marketplace:', error);
    return false;
  }
}

/**
 * Remove a marketplace (via Claude CLI).
 */
export async function removeMarketplace(name: string): Promise<boolean> {
  try {
    const cmd = `claude plugin marketplace remove "${name}"`;
    console.log(`[PluginsManager] Running: ${cmd}`);
    const stdout = await execInPty(cmd, { timeout: 30000 });

    if (stdout) console.log(`[PluginsManager] ${stdout}`);

    console.log(`[PluginsManager] Marketplace removed: ${name}`);
    return true;
  } catch (error) {
    console.error('[PluginsManager] Failed to remove marketplace:', error);
    return false;
  }
}

/**
 * Refresh marketplaces (via Claude CLI).
 */
export async function refreshMarketplaces(name?: string): Promise<boolean> {
  try {
    const cmd = name
      ? `claude plugin marketplace update "${name}"`
      : 'claude plugin marketplace update';

    console.log(`[PluginsManager] Running: ${cmd}`);
    const stdout = await execInPty(cmd);

    if (stdout) console.log(`[PluginsManager] ${stdout}`);

    console.log(`[PluginsManager] Marketplaces refreshed`);
    return true;
  } catch (error) {
    console.error('[PluginsManager] Failed to refresh marketplaces:', error);
    return false;
  }
}

interface PluginJson {
  name: string;
  description?: string;
  version?: string;
  author?: {
    name?: string;
    email?: string;
  };
}

interface MarketplaceJson {
  name: string;
  description?: string;
  plugins?: Array<{
    name: string;
    description?: string;
    author?: {
      name?: string;
      email?: string;
    };
  }>;
}

/**
 * Scan available plugins in marketplaces.
 */
export function getAvailablePlugins(marketplaceName?: string): AvailablePlugin[] {
  const marketplaces = readKnownMarketplaces();
  const installed = readInstalledPlugins();
  const installedIds = new Set(Object.keys(installed.plugins));

  const plugins: AvailablePlugin[] = [];

  const marketplaceEntries = marketplaceName
    ? Object.entries(marketplaces).filter(([name]) => name === marketplaceName)
    : Object.entries(marketplaces);

  for (const [mpName, mpData] of marketplaceEntries) {
    // Approach 1: check marketplace.json (e.g. claude-plugins-official).
    const marketplaceJsonPath = path.join(
      mpData.installLocation,
      '.claude-plugin',
      'marketplace.json'
    );

    if (fs.existsSync(marketplaceJsonPath)) {
      try {
        const content = fs.readFileSync(marketplaceJsonPath, 'utf-8');
        const mpJson = JSON.parse(content) as MarketplaceJson;

        if (mpJson.plugins) {
          for (const plugin of mpJson.plugins) {
            const pluginId = `${plugin.name}@${mpName}`;
            plugins.push({
              name: plugin.name,
              description: plugin.description,
              author: plugin.author,
              marketplace: mpName,
              installed: installedIds.has(pluginId),
            });
          }
        }
        continue;
      } catch (err) {
        console.warn(`[PluginsManager] Failed to read marketplace.json for ${mpName}:`, err);
      }
    }

    // Approach 2: check root plugin.json (the whole repo is a single plugin).
    const rootPluginJsonPath = path.join(mpData.installLocation, '.claude-plugin', 'plugin.json');
    if (fs.existsSync(rootPluginJsonPath)) {
      try {
        const content = fs.readFileSync(rootPluginJsonPath, 'utf-8');
        const pluginJson = JSON.parse(content) as PluginJson;
        const pluginId = `${pluginJson.name}@${mpName}`;

        plugins.push({
          name: pluginJson.name,
          description: pluginJson.description,
          author: pluginJson.author,
          marketplace: mpName,
          installed: installedIds.has(pluginId),
        });
        continue;
      } catch (err) {
        console.warn(`[PluginsManager] Failed to read root plugin.json for ${mpName}:`, err);
      }
    }

    // Approach 3: scan plugin.json in subdirectories (e.g. nowledge-community).
    try {
      const dirs = fs.readdirSync(mpData.installLocation, { withFileTypes: true });

      for (const dir of dirs) {
        if (!dir.isDirectory() || dir.name.startsWith('.')) continue;

        // Check dir/plugin.json.
        const pluginJsonPath = path.join(mpData.installLocation, dir.name, 'plugin.json');
        if (fs.existsSync(pluginJsonPath)) {
          try {
            const content = fs.readFileSync(pluginJsonPath, 'utf-8');
            const pluginJson = JSON.parse(content) as PluginJson;
            const pluginId = `${pluginJson.name}@${mpName}`;

            plugins.push({
              name: pluginJson.name,
              description: pluginJson.description,
              author: pluginJson.author,
              marketplace: mpName,
              installed: installedIds.has(pluginId),
            });
          } catch (err) {
            console.warn(`[PluginsManager] Failed to read plugin.json for ${dir.name}:`, err);
          }
        }
      }
    } catch (err) {
      console.warn(`[PluginsManager] Failed to scan directory for ${mpName}:`, err);
    }
  }

  return plugins;
}

/**
 * Install a plugin (via Claude CLI).
 */
export async function installPlugin(pluginName: string, marketplace?: string): Promise<boolean> {
  try {
    const pluginSpec = marketplace ? `${pluginName}@${marketplace}` : pluginName;
    const cmd = `claude plugin install "${pluginSpec}"`;

    console.log(`[PluginsManager] Running: ${cmd}`);
    const stdout = await execInPty(cmd, { timeout: 120000 });

    if (stdout) console.log(`[PluginsManager] ${stdout}`);

    console.log(`[PluginsManager] Plugin installed: ${pluginSpec}`);
    return true;
  } catch (error) {
    console.error('[PluginsManager] Failed to install plugin:', error);
    return false;
  }
}

/**
 * Uninstall a plugin (via Claude CLI).
 */
export async function uninstallPlugin(pluginId: string): Promise<boolean> {
  try {
    const cmd = `claude plugin uninstall "${pluginId}"`;

    console.log(`[PluginsManager] Running: ${cmd}`);
    const stdout = await execInPty(cmd, { timeout: 30000 });

    if (stdout) console.log(`[PluginsManager] ${stdout}`);

    console.log(`[PluginsManager] Plugin uninstalled: ${pluginId}`);
    return true;
  } catch (error) {
    console.error('[PluginsManager] Failed to uninstall plugin:', error);
    return false;
  }
}
