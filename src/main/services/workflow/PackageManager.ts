/**
 * Solution Package Manager
 * Manages workflow solution packages stored in .lingshu/tasks/
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import type { ExecutionMode, SolutionPackage } from '@shared/types/workflow';

/**
 * Get the tasks directory path for a project
 */
function getTasksDir(projectPath: string): string {
  return path.join(projectPath, '.lingshu', 'tasks');
}

/**
 * Get the archive directory path for a project
 */
function getArchiveDir(projectPath: string): string {
  return path.join(projectPath, '.lingshu', 'archive');
}

/**
 * Generate a package ID with timestamp
 * Format: YYYYMMDDHHMM_feature-slug
 */
export function generatePackageId(name: string): string {
  const now = new Date();
  const timestamp = now.toISOString().replace(/[-:T]/g, '').slice(0, 12); // YYYYMMDDHHMM

  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-') // Keep Chinese characters
    .replace(/^-|-$/g, '')
    .slice(0, 50);

  return `${timestamp}_${slug}`;
}

/**
 * Get package directory path
 */
function getPackagePath(projectPath: string, packageId: string): string {
  return path.join(getTasksDir(projectPath), packageId);
}

/**
 * Ensure directory exists
 */
function ensureDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * Create a new solution package
 */
export function createPackage(
  projectPath: string,
  name: string,
  mode: ExecutionMode = 'standard'
): SolutionPackage {
  const id = generatePackageId(name);
  const packagePath = getPackagePath(projectPath, id);

  ensureDir(packagePath);

  const pkg: SolutionPackage = {
    id,
    name,
    mode,
    stages: {},
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Save status.json
  const statusPath = path.join(packagePath, 'status.json');
  fs.writeFileSync(statusPath, JSON.stringify(pkg, null, 2));

  // Create empty proposal.md
  const proposalPath = path.join(packagePath, 'proposal.md');
  fs.writeFileSync(
    proposalPath,
    `# ${name}\n\n> Created: ${new Date().toISOString()}\n\n## Summary\n\n(To be filled during Design stage)\n`
  );

  // Create empty tasks.md
  const tasksPath = path.join(packagePath, 'tasks.md');
  fs.writeFileSync(
    tasksPath,
    `# Tasks: ${name}\n\n## Task List\n\n(To be filled during Design stage)\n`
  );

  console.log(`[PackageManager] Created package: ${id}`);
  return pkg;
}

/**
 * Read a solution package
 */
export function readPackage(projectPath: string, packageId: string): SolutionPackage | null {
  const statusPath = path.join(getPackagePath(projectPath, packageId), 'status.json');

  if (!fs.existsSync(statusPath)) {
    return null;
  }

  try {
    const content = fs.readFileSync(statusPath, 'utf-8');
    const pkg = JSON.parse(content) as SolutionPackage;
    // Convert date strings back to Date objects
    pkg.createdAt = new Date(pkg.createdAt);
    pkg.updatedAt = new Date(pkg.updatedAt);
    if (pkg.completedAt) pkg.completedAt = new Date(pkg.completedAt);
    if (pkg.archivedAt) pkg.archivedAt = new Date(pkg.archivedAt);
    return pkg;
  } catch (error) {
    console.error(`[PackageManager] Failed to read package ${packageId}:`, error);
    return null;
  }
}

/**
 * Update a solution package
 */
export function updatePackage(projectPath: string, pkg: SolutionPackage): boolean {
  const statusPath = path.join(getPackagePath(projectPath, pkg.id), 'status.json');

  try {
    pkg.updatedAt = new Date();
    fs.writeFileSync(statusPath, JSON.stringify(pkg, null, 2));
    console.log(`[PackageManager] Updated package: ${pkg.id}`);
    return true;
  } catch (error) {
    console.error(`[PackageManager] Failed to update package ${pkg.id}:`, error);
    return false;
  }
}

/**
 * List all active packages
 */
export function listPackages(projectPath: string): SolutionPackage[] {
  const tasksDir = getTasksDir(projectPath);

  if (!fs.existsSync(tasksDir)) {
    return [];
  }

  const packages: SolutionPackage[] = [];
  const entries = fs.readdirSync(tasksDir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const pkg = readPackage(projectPath, entry.name);
      if (pkg) {
        packages.push(pkg);
      }
    }
  }

  // Sort by creation date (newest first)
  return packages.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

/**
 * Archive a completed package
 */
export function archivePackage(projectPath: string, packageId: string): boolean {
  const sourcePath = getPackagePath(projectPath, packageId);
  const archiveDir = getArchiveDir(projectPath);
  const destPath = path.join(archiveDir, packageId);

  if (!fs.existsSync(sourcePath)) {
    console.error(`[PackageManager] Package not found: ${packageId}`);
    return false;
  }

  try {
    ensureDir(archiveDir);

    // Update status before archiving
    const pkg = readPackage(projectPath, packageId);
    if (pkg) {
      pkg.archivedAt = new Date();
      updatePackage(projectPath, pkg);
    }

    // Move to archive
    fs.renameSync(sourcePath, destPath);
    console.log(`[PackageManager] Archived package: ${packageId}`);
    return true;
  } catch (error) {
    console.error(`[PackageManager] Failed to archive package ${packageId}:`, error);
    return false;
  }
}

/**
 * Delete a package (use with caution)
 */
export function deletePackage(projectPath: string, packageId: string): boolean {
  const packagePath = getPackagePath(projectPath, packageId);

  if (!fs.existsSync(packagePath)) {
    return false;
  }

  try {
    fs.rmSync(packagePath, { recursive: true });
    console.log(`[PackageManager] Deleted package: ${packageId}`);
    return true;
  } catch (error) {
    console.error(`[PackageManager] Failed to delete package ${packageId}:`, error);
    return false;
  }
}

/**
 * Update proposal.md content
 */
export function updateProposal(projectPath: string, packageId: string, content: string): boolean {
  const proposalPath = path.join(getPackagePath(projectPath, packageId), 'proposal.md');

  try {
    fs.writeFileSync(proposalPath, content);
    return true;
  } catch (error) {
    console.error(`[PackageManager] Failed to update proposal:`, error);
    return false;
  }
}

/**
 * Update tasks.md content
 */
export function updateTasks(projectPath: string, packageId: string, content: string): boolean {
  const tasksPath = path.join(getPackagePath(projectPath, packageId), 'tasks.md');

  try {
    fs.writeFileSync(tasksPath, content);
    return true;
  } catch (error) {
    console.error(`[PackageManager] Failed to update tasks:`, error);
    return false;
  }
}

/**
 * Read proposal.md content
 */
export function readProposal(projectPath: string, packageId: string): string | null {
  const proposalPath = path.join(getPackagePath(projectPath, packageId), 'proposal.md');

  if (!fs.existsSync(proposalPath)) {
    return null;
  }

  return fs.readFileSync(proposalPath, 'utf-8');
}

/**
 * Read tasks.md content
 */
export function readTasks(projectPath: string, packageId: string): string | null {
  const tasksPath = path.join(getPackagePath(projectPath, packageId), 'tasks.md');

  if (!fs.existsSync(tasksPath)) {
    return null;
  }

  return fs.readFileSync(tasksPath, 'utf-8');
}

/**
 * Save context snapshot
 */
export function saveContext(projectPath: string, packageId: string, context: unknown): boolean {
  const contextPath = path.join(getPackagePath(projectPath, packageId), 'context.json');

  try {
    fs.writeFileSync(contextPath, JSON.stringify(context, null, 2));
    return true;
  } catch (error) {
    console.error(`[PackageManager] Failed to save context:`, error);
    return false;
  }
}

/**
 * Read context snapshot
 */
export function readContext(projectPath: string, packageId: string): unknown | null {
  const contextPath = path.join(getPackagePath(projectPath, packageId), 'context.json');

  if (!fs.existsSync(contextPath)) {
    return null;
  }

  try {
    return JSON.parse(fs.readFileSync(contextPath, 'utf-8'));
  } catch {
    return null;
  }
}
