// Filename search params
export interface FileSearchParams {
  rootPath: string;
  query: string;
  maxResults?: number;
  useGitignore?: boolean; // Whether to respect .gitignore (skip ignored files); default true
}

// Content search params
export interface ContentSearchParams {
  rootPath: string;
  query: string;
  maxResults?: number;
  caseSensitive?: boolean;
  wholeWord?: boolean;
  regex?: boolean;
  filePattern?: string; // glob pattern, e.g. "*.ts"
  useGitignore?: boolean; // Whether to respect .gitignore (skip ignored files); default true
}

// Filename search result
export interface FileSearchResult {
  path: string;
  name: string;
  relativePath: string;
  score: number;
}

// Content search match
export interface ContentSearchMatch {
  path: string;
  relativePath: string;
  line: number;
  column: number; // 0-based column position
  matchLength: number; // length of matched text
  content: string;
  beforeContext?: string[];
  afterContext?: string[];
}

// Content search result
export interface ContentSearchResult {
  matches: ContentSearchMatch[];
  totalMatches: number;
  totalFiles: number;
  truncated: boolean;
}
