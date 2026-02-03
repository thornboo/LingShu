/**
 * Claude plugins type definitions.
 */

export interface InstalledPlugin {
  scope: 'user' | 'project';
  installPath: string;
  version: string;
  installedAt: string;
  lastUpdated: string;
  isLocal: boolean;
  gitCommitSha?: string;
}

export interface Plugin {
  /** Plugin ID, format: name@marketplace */
  id: string;
  /** Plugin name */
  name: string;
  /** Marketplace */
  marketplace: string;
  /** Version */
  version: string;
  /** Install path */
  installPath: string;
  /** Enabled */
  enabled: boolean;
  /** Installed at */
  installedAt: string;
  /** Last updated */
  lastUpdated: string;
}

export interface PluginMarketplace {
  /** Marketplace name */
  name: string;
  /** GitHub repository */
  repo: string;
  /** Install location */
  installLocation: string;
  /** Last updated */
  lastUpdated: string;
}

export interface AvailablePlugin {
  /** Plugin name */
  name: string;
  /** Plugin description */
  description?: string;
  /** Author */
  author?: {
    name?: string;
    email?: string;
  };
  /** Marketplace */
  marketplace: string;
  /** Installed */
  installed: boolean;
}
