import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import type {
  McpHttpConfig,
  McpHttpServer,
  McpServer,
  McpServerConfig,
  McpStdioConfig,
  McpStdioServer,
} from '@shared/types';
import { isHttpMcpConfig, isHttpMcpServer, isStdioMcpServer } from '@shared/types';

function getClaudeJsonPath(): string {
  return path.join(os.homedir(), '.claude.json');
}

interface ClaudeJson {
  mcpServers?: Record<string, McpServerConfig>;
  [key: string]: unknown;
}

/**
 * Read ~/.claude.json.
 */
function readClaudeJson(): ClaudeJson {
  try {
    const jsonPath = getClaudeJsonPath();
    if (!fs.existsSync(jsonPath)) {
      return {};
    }
    const content = fs.readFileSync(jsonPath, 'utf-8');
    return JSON.parse(content) as ClaudeJson;
  } catch (error) {
    console.error('[McpManager] Failed to read .claude.json:', error);
    return {};
  }
}

/**
 * Write ~/.claude.json.
 */
function writeClaudeJson(data: ClaudeJson): boolean {
  try {
    const jsonPath = getClaudeJsonPath();
    fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), { mode: 0o600 });
    return true;
  } catch (error) {
    console.error('[McpManager] Failed to write .claude.json:', error);
    return false;
  }
}

/**
 * Read current MCP server configs.
 */
export function readMcpServers(): Record<string, McpServerConfig> {
  const data = readClaudeJson();
  return data.mcpServers ?? {};
}

/**
 * Convert a config entry to McpServer.
 */
function configToServer(id: string, config: McpServerConfig): McpServer {
  if (isHttpMcpConfig(config)) {
    return {
      id,
      name: id,
      transportType: config.type,
      url: config.url,
      headers: config.headers,
      enabled: true,
    } as McpHttpServer;
  }
  return {
    id,
    name: id,
    transportType: 'stdio',
    command: config.command,
    args: config.args,
    env: config.env,
    enabled: true,
  } as McpStdioServer;
}

/**
 * Convert McpServer to a config entry.
 * Backward compatibility: servers without transportType but with command are treated as stdio.
 */
function serverToConfig(server: McpServer): McpServerConfig | null {
  if (isHttpMcpServer(server)) {
    return {
      type: server.transportType,
      url: server.url,
      ...(server.headers && Object.keys(server.headers).length > 0 && { headers: server.headers }),
    } as McpHttpConfig;
  }
  // Backward compatibility: check whether the command field exists.
  const command = isStdioMcpServer(server)
    ? server.command
    : (server as { command?: string }).command;
  if (!command) {
    return null;
  }
  return {
    command,
    ...(server.args && server.args.length > 0 && { args: server.args }),
    ...(server.env && Object.keys(server.env).length > 0 && { env: server.env }),
  } as McpStdioConfig;
}

/**
 * Sync enabled MCP servers to ~/.claude.json.
 * Only write servers with enabled=true.
 * Note: preserve existing HTTP/SSE configs.
 */
export function syncMcpServers(servers: McpServer[]): boolean {
  const data = readClaudeJson();
  const existingConfigs = data.mcpServers ?? {};

  // Build mcpServers object (enabled only).
  const mcpServers: Record<string, McpServerConfig> = {};

  for (const server of servers) {
    if (!server.enabled) continue;

    // Check existing config and preserve full HTTP/SSE configuration.
    const existingConfig = existingConfigs[server.id];
    if (existingConfig && isHttpMcpConfig(existingConfig)) {
      // For HTTP/SSE, keep the existing config.
      mcpServers[server.id] = existingConfig;
    } else {
      // For stdio, use server data.
      const config = serverToConfig(server);
      if (config) {
        mcpServers[server.id] = config;
      } else if (existingConfig) {
        // If conversion fails but an existing config exists, keep it.
        mcpServers[server.id] = existingConfig;
      }
    }
  }

  data.mcpServers = mcpServers;
  const success = writeClaudeJson(data);

  if (success) {
    console.log(`[McpManager] Synced ${Object.keys(mcpServers).length} MCP servers`);
  }

  return success;
}

/**
 * Add or update a single MCP server.
 * Preserve existing config and only modify the specified server.
 */
export function upsertMcpServer(server: McpServer): boolean {
  const data = readClaudeJson();

  if (!data.mcpServers) {
    data.mcpServers = {};
  }

  const existingConfig = data.mcpServers[server.id];

  if (server.enabled) {
    // Convert server to config.
    const config = serverToConfig(server);
    if (config) {
      data.mcpServers[server.id] = config;
    } else if (existingConfig) {
      // Conversion failed but an existing config exists; keep it.
      data.mcpServers[server.id] = existingConfig;
    }
    // If conversion fails and there is no existing config, do not write.
  } else {
    // If disabled, remove it from config.
    delete data.mcpServers[server.id];
  }

  return writeClaudeJson(data);
}

/**
 * Delete an MCP server.
 */
export function deleteMcpServer(serverId: string): boolean {
  const data = readClaudeJson();

  if (data.mcpServers) {
    delete data.mcpServers[serverId];
  }

  return writeClaudeJson(data);
}

// Re-export utility functions
export { configToServer, serverToConfig };
