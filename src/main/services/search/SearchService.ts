import { spawn } from 'node:child_process';
import { basename, relative } from 'node:path';
import type {
  ContentSearchMatch,
  ContentSearchParams,
  ContentSearchResult,
  FileSearchParams,
  FileSearchResult,
} from '@shared/types';
import { rgPath as originalRgPath } from '@vscode/ripgrep';
import { killProcessTree } from '../../utils/processUtils';

const MAX_FILE_RESULTS = 100;
const MAX_CONTENT_RESULTS = 500;
const SEARCH_TIMEOUT_MS = 10000;

// Common exclude rules
const EXCLUDE_GLOBS = [
  '!node_modules/**',
  '!dist/**',
  '!build/**',
  '!.git/**',
  '!*.lock',
  '!package-lock.json',
];

const rgPath = originalRgPath.replace(/\.asar([\\/])/, '.asar.unpacked$1');

// Fuzzy match scoring
function fuzzyMatch(query: string, target: string): number {
  const queryLower = query.toLowerCase();
  const targetLower = target.toLowerCase();

  // Exact match
  if (targetLower === queryLower) return 1000;

  // Substring match
  if (targetLower.includes(queryLower)) {
    // Prefix matches score higher
    if (targetLower.startsWith(queryLower)) return 900;
    return 800 - targetLower.indexOf(queryLower);
  }

  // Fuzzy match (consecutive characters)
  let score = 0;
  let queryIndex = 0;
  let consecutiveBonus = 0;

  for (let i = 0; i < targetLower.length && queryIndex < queryLower.length; i++) {
    if (targetLower[i] === queryLower[queryIndex]) {
      score += 10 + consecutiveBonus;
      consecutiveBonus += 5;
      queryIndex++;
    } else {
      consecutiveBonus = 0;
    }
  }

  // Only valid if all query characters are matched.
  if (queryIndex === queryLower.length) {
    return score;
  }

  return 0;
}

// Use ripgrep to list all files.
async function getAllFilesWithRipgrep(
  rootPath: string
): Promise<{ path: string; name: string; relativePath: string }[]> {
  return new Promise((resolve) => {
    const args = ['--files', ...EXCLUDE_GLOBS.flatMap((g) => ['--glob', g]), rootPath];

    const files: { path: string; name: string; relativePath: string }[] = [];
    let buffer = '';

    const rg = spawn(rgPath, args);

    rg.stdout.on('data', (data) => {
      buffer += data.toString();
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const filePath = line.trim();
        if (!filePath) continue;

        files.push({
          path: filePath,
          name: basename(filePath),
          relativePath: relative(rootPath, filePath),
        });
      }
    });

    const timeoutId = setTimeout(() => {
      rg.stdout.removeAllListeners('data');
      rg.removeAllListeners('close');
      rg.removeAllListeners('error');
      killProcessTree(rg);
      resolve(files);
    }, SEARCH_TIMEOUT_MS);

    rg.on('close', () => {
      clearTimeout(timeoutId);

      // Handle the last line.
      if (buffer.trim()) {
        const filePath = buffer.trim();
        files.push({
          path: filePath,
          name: basename(filePath),
          relativePath: relative(rootPath, filePath),
        });
      }

      resolve(files);
    });

    rg.on('error', (err) => {
      clearTimeout(timeoutId);
      console.error('[SearchService] ripgrep --files spawn error:', err.message);
      resolve([]);
    });
  });
}

export class SearchService {
  // Filename search (ripgrep --files)
  async searchFiles(params: FileSearchParams): Promise<FileSearchResult[]> {
    const { rootPath, query, maxResults = MAX_FILE_RESULTS } = params;

    if (!query.trim()) return [];

    const allFiles = await getAllFilesWithRipgrep(rootPath);

    // Compute match scores and sort.
    const scoredResults = allFiles
      .map((file) => {
        // Match both filename and relative path.
        const nameScore = fuzzyMatch(query, file.name);
        const pathScore = fuzzyMatch(query, file.relativePath) * 0.8;
        return {
          ...file,
          score: Math.max(nameScore, pathScore),
        };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxResults);

    return scoredResults;
  }

  // Content search (ripgrep)
  async searchContent(params: ContentSearchParams): Promise<ContentSearchResult> {
    const {
      rootPath,
      query,
      maxResults = MAX_CONTENT_RESULTS,
      caseSensitive = false,
      wholeWord = false,
      regex = false,
      filePattern,
      useGitignore = true,
    } = params;

    if (!query.trim()) {
      return { matches: [], totalMatches: 0, totalFiles: 0, truncated: false };
    }

    return new Promise((resolve) => {
      const args = [
        '--json',
        '--line-number',
        '--column',
        '--max-count',
        '100',
        '--max-filesize',
        '1M',
      ];

      // Exclude common directories.
      args.push(...EXCLUDE_GLOBS.flatMap((g) => ['--glob', g]));

      // ripgrep respects .gitignore by default; add --no-ignore when disabled.
      if (!useGitignore) args.push('--no-ignore');

      if (!caseSensitive) args.push('-i');
      if (wholeWord) args.push('-w');
      if (!regex) args.push('-F');
      if (filePattern) args.push('--glob', filePattern);

      args.push('--', query, rootPath);

      const matches: ContentSearchMatch[] = [];
      const fileSet = new Set<string>();
      let totalMatches = 0;
      let truncated = false;
      let stderr = '';

      const rg = spawn(rgPath, args);
      let buffer = '';

      rg.stdout.on('data', (data) => {
        buffer += data.toString();
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.trim()) continue;

          try {
            const json = JSON.parse(line);
            if (json.type === 'match') {
              totalMatches++;
              fileSet.add(json.data.path.text);

              if (matches.length < maxResults) {
                const submatch = json.data.submatches?.[0];
                const match: ContentSearchMatch = {
                  path: json.data.path.text,
                  relativePath: relative(rootPath, json.data.path.text),
                  line: json.data.line_number,
                  column: submatch?.start || 0,
                  matchLength: submatch ? submatch.end - submatch.start : 0,
                  content: json.data.lines.text.replace(/\n$/, ''),
                };
                matches.push(match);
              } else {
                truncated = true;
              }
            }
          } catch {
            // Ignore parse errors.
          }
        }
      });

      rg.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      const timeoutId = setTimeout(() => {
        rg.stdout.removeAllListeners('data');
        rg.stderr.removeAllListeners('data');
        rg.removeAllListeners('close');
        rg.removeAllListeners('error');
        killProcessTree(rg);
        resolve({
          matches,
          totalMatches,
          totalFiles: fileSet.size,
          truncated: true,
        });
      }, SEARCH_TIMEOUT_MS);

      rg.on('close', (code) => {
        clearTimeout(timeoutId);

        // Handle the last line.
        if (buffer.trim()) {
          try {
            const json = JSON.parse(buffer);
            if (json.type === 'match') {
              totalMatches++;
              fileSet.add(json.data.path.text);
              if (matches.length < maxResults) {
                const submatch = json.data.submatches?.[0];
                const match: ContentSearchMatch = {
                  path: json.data.path.text,
                  relativePath: relative(rootPath, json.data.path.text),
                  line: json.data.line_number,
                  column: submatch?.start || 0,
                  matchLength: submatch ? submatch.end - submatch.start : 0,
                  content: json.data.lines.text.replace(/\n$/, ''),
                };
                matches.push(match);
              }
            }
          } catch {
            // ignore
          }
        }

        if (code === 2 && stderr) {
          console.error('[SearchService] ripgrep error:', stderr);
        }

        resolve({
          matches,
          totalMatches,
          totalFiles: fileSet.size,
          truncated,
        });
      });

      rg.on('error', (err) => {
        clearTimeout(timeoutId);
        console.error('[SearchService] ripgrep spawn error:', err.message);
        resolve({
          matches: [],
          totalMatches: 0,
          totalFiles: 0,
          truncated: false,
        });
      });
    });
  }
}

export const searchService = new SearchService();
