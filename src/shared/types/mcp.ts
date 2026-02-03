/**
 * MCP (Model Context Protocol) server type definitions.
 * Supports stdio, http, and sse transport types.
 */

export type McpTransportType = 'stdio' | 'http' | 'sse';

/**
 * stdio MCP config.
 */
export interface McpStdioConfig {
  command: string;
  args?: string[];
  env?: Record<string, string>;
}

/**
 * HTTP/SSE MCP config.
 */
export interface McpHttpConfig {
  type: 'http' | 'sse';
  url: string;
  headers?: Record<string, string>;
}

/**
 * MCP server config (read from ~/.claude.json).
 */
export type McpServerConfig = McpStdioConfig | McpHttpConfig;

/**
 * Type guard: HTTP/SSE config.
 */
export function isHttpMcpConfig(config: McpServerConfig): config is McpHttpConfig {
  return 'type' in config && (config.type === 'http' || config.type === 'sse');
}

/**
 * Type guard: stdio config.
 */
export function isStdioMcpConfig(config: McpServerConfig): config is McpStdioConfig {
  return 'command' in config && !('type' in config);
}

/**
 * stdio MCP server (editable in UI).
 */
export interface McpStdioServer {
  id: string;
  name: string;
  description?: string;
  transportType: 'stdio';
  command: string;
  args?: string[];
  env?: Record<string, string>;
  enabled: boolean;
}

/**
 * HTTP/SSE MCP server (read-only in UI).
 */
export interface McpHttpServer {
  id: string;
  name: string;
  description?: string;
  transportType: 'http' | 'sse';
  url: string;
  headers?: Record<string, string>;
  enabled: boolean;
}

/**
 * MCP server (union type).
 */
export type McpServer = McpStdioServer | McpHttpServer;

/**
 * Type guard: HTTP/SSE server.
 */
export function isHttpMcpServer(server: McpServer): server is McpHttpServer {
  return server.transportType === 'http' || server.transportType === 'sse';
}

/**
 * Type guard: stdio server.
 */
export function isStdioMcpServer(server: McpServer): server is McpStdioServer {
  return server.transportType === 'stdio';
}
