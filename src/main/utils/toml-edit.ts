/**
 * TOML edit utilities based on @rainbowatcher/toml-edit-js (WASM).
 *
 * This wrapper provides format-preserving TOML editing while keeping the init logic
 * centralized for the Electron main process.
 */

import init, {
  initSync,
  edit as rawEdit,
  parse as rawParse,
  stringify as rawStringify,
} from '@rainbowatcher/toml-edit-js';

let initialized = false;

export function ensureTomlInitSync(): void {
  if (initialized) return;
  initSync();
  initialized = true;
}

export async function ensureTomlInit(): Promise<void> {
  if (initialized) return;
  await init();
  initialized = true;
}

export function parseToml<T = Record<string, unknown>>(content: string): T {
  ensureTomlInitSync();
  return rawParse(content) as T;
}

export function stringifyToml(data: Record<string, unknown>): string {
  ensureTomlInitSync();
  return rawStringify(data);
}

export function editToml(content: string, path: string, value: unknown): string {
  ensureTomlInitSync();
  return rawEdit(content, path, value);
}

export function batchEditToml(content: string, edits: Array<[string, unknown]>): string {
  ensureTomlInitSync();
  let result = content;
  for (const [path, value] of edits) {
    result = rawEdit(result, path, value);
  }
  return result;
}
