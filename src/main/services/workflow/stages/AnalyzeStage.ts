/**
 * Analyze Stage
 * Analyzes project structure, tech stack, and relevant code
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import type {
  AnalyzeContext,
  AnalyzeOutput,
  CodePatterns,
  ProjectInfo,
  RelevantFile,
  WorkflowContext,
} from '@shared/types/workflow';

/**
 * Detect project type from package.json
 */
function detectProjectType(projectPath: string): ProjectInfo['type'] {
  const packageJsonPath = path.join(projectPath, 'package.json');

  if (!fs.existsSync(packageJsonPath)) {
    return 'unknown';
  }

  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const deps = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    };

    if (deps.electron) return 'electron';
    if (deps.next || deps.nuxt || deps.react || deps.vue) return 'web';
    if (deps.express || deps.fastify || deps.koa) return 'node';

    return 'unknown';
  } catch {
    return 'unknown';
  }
}

/**
 * Detect frameworks used in the project
 */
function detectFrameworks(projectPath: string): string[] {
  const packageJsonPath = path.join(projectPath, 'package.json');
  const frameworks: string[] = [];

  if (!fs.existsSync(packageJsonPath)) {
    return frameworks;
  }

  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const deps = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    };

    if (deps.react) frameworks.push('react');
    if (deps.vue) frameworks.push('vue');
    if (deps.electron) frameworks.push('electron');
    if (deps.tailwindcss) frameworks.push('tailwind');
    if (deps.zustand) frameworks.push('zustand');

    return frameworks;
  } catch {
    return frameworks;
  }
}

/**
 * Detect primary language
 */
function detectLanguage(projectPath: string): 'typescript' | 'javascript' {
  const tsconfigPath = path.join(projectPath, 'tsconfig.json');
  return fs.existsSync(tsconfigPath) ? 'typescript' : 'javascript';
}

/**
 * Get project info
 */
export function getProjectInfo(projectPath: string): ProjectInfo {
  const packageJsonPath = path.join(projectPath, 'package.json');
  let name = path.basename(projectPath);

  if (fs.existsSync(packageJsonPath)) {
    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
      name = packageJson.name || name;
    } catch {
      // Use directory name
    }
  }

  return {
    name,
    type: detectProjectType(projectPath),
    framework: detectFrameworks(projectPath),
    language: detectLanguage(projectPath),
  };
}

/**
 * Find relevant files based on request keywords
 */
export function findRelevantFiles(
  projectPath: string,
  request: string,
  maxFiles: number = 10
): RelevantFile[] {
  const relevantFiles: RelevantFile[] = [];
  const keywords = extractKeywords(request);

  const searchDirs = ['src', 'lib', 'app', 'pages', 'components'];

  for (const dir of searchDirs) {
    const dirPath = path.join(projectPath, dir);
    if (fs.existsSync(dirPath)) {
      searchDirectory(dirPath, keywords, relevantFiles, projectPath);
    }
  }

  return relevantFiles.sort((a, b) => b.relevance - a.relevance).slice(0, maxFiles);
}

/**
 * Extract keywords from request
 */
function extractKeywords(request: string): string[] {
  const stopWords = new Set([
    'the',
    'a',
    'an',
    'is',
    'are',
    'to',
    'of',
    'in',
    'for',
    'on',
    'with',
    'add',
    'create',
    'implement',
    'fix',
    'update',
    'change',
  ]);

  return request
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));
}

/**
 * Search directory for relevant files
 */
function searchDirectory(
  dirPath: string,
  keywords: string[],
  results: RelevantFile[],
  projectPath: string
): void {
  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules' && !entry.name.startsWith('.')) {
          searchDirectory(fullPath, keywords, results, projectPath);
        }
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (['.ts', '.tsx', '.js', '.jsx'].includes(ext)) {
          const relevance = calculateFileRelevance(fullPath, entry.name, keywords);
          if (relevance > 0) {
            results.push({
              path: path.relative(projectPath, fullPath),
              relevance,
              summary: generateFileSummary(fullPath),
            });
          }
        }
      }
    }
  } catch {
    // Skip directories we can't read
  }
}

/**
 * Calculate file relevance based on keywords
 */
function calculateFileRelevance(filePath: string, fileName: string, keywords: string[]): number {
  let relevance = 0;
  const fileNameLower = fileName.toLowerCase();

  for (const keyword of keywords) {
    if (fileNameLower.includes(keyword)) {
      relevance += 0.3;
    }
  }

  try {
    const content = fs.readFileSync(filePath, 'utf-8').slice(0, 1000).toLowerCase();
    for (const keyword of keywords) {
      if (content.includes(keyword)) {
        relevance += 0.1;
      }
    }
  } catch {
    // Skip files we can't read
  }

  return Math.min(1, relevance);
}

/**
 * Generate a brief summary of a file
 */
function generateFileSummary(filePath: string): string {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n').slice(0, 20);

    for (const line of lines) {
      if (line.match(/^export\s+(default\s+)?(function|class|const|interface|type)/)) {
        return line.trim().slice(0, 100);
      }
    }

    return 'Source file';
  } catch {
    return 'Unable to read file';
  }
}

/**
 * Detect code patterns in the project
 */
export function detectCodePatterns(projectPath: string): CodePatterns {
  return {
    componentStyle: 'functional',
    stateManagement: detectStateManagement(projectPath),
    fileNaming: 'PascalCase',
  };
}

/**
 * Detect state management approach
 */
function detectStateManagement(projectPath: string): string {
  const packageJsonPath = path.join(projectPath, 'package.json');

  if (fs.existsSync(packageJsonPath)) {
    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
      const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };

      if (deps.zustand) return 'zustand';
      if (deps.redux) return 'redux';
      if (deps.mobx) return 'mobx';
    } catch {
      // Continue
    }
  }

  return 'react-state';
}

/**
 * Execute the Analyze stage
 */
export async function executeAnalyzeStage(context: WorkflowContext): Promise<AnalyzeOutput> {
  const { projectPath, userRequest } = context;

  const projectInfo = getProjectInfo(projectPath);
  const relevantFiles = findRelevantFiles(projectPath, userRequest);
  const patterns = detectCodePatterns(projectPath);

  const analyzeContext: AnalyzeContext = {
    projectInfo,
    relevantFiles,
    patterns,
    constraints: {
      designSystem: fs.existsSync(path.join(projectPath, 'dev-docs/design-system.md'))
        ? 'dev-docs/design-system.md'
        : undefined,
      codeStyle: fs.existsSync(path.join(projectPath, 'biome.json')) ? 'biome.json' : undefined,
    },
  };

  const impactAnalysis = {
    filesToModify: relevantFiles.filter((f) => f.relevance > 0.3).map((f) => f.path),
    filesToCreate: [] as string[],
    potentialRisks: relevantFiles.length > 5 ? ['Multiple files may need modification'] : [],
  };

  const recommendations = [
    'Use functional components with hooks',
    'Follow existing Zustand store patterns',
  ];

  return {
    context: analyzeContext,
    impactAnalysis,
    recommendations,
  };
}
