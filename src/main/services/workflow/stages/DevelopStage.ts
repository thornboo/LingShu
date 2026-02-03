/**
 * Develop Stage
 * Executes tasks and verifies results
 */
import { exec } from 'node:child_process';
import { promisify } from 'node:util';
import type {
  DesignOutput,
  DevelopOutput,
  TaskItem,
  TaskVerification,
  WorkflowContext,
} from '@shared/types/workflow';
import * as PackageManager from '../PackageManager';
import { generateTasksMarkdown } from './DesignStage';

const execAsync = promisify(exec);

/**
 * Execute a single task
 * In production, this would delegate to an AI agent
 */
export async function executeTask(task: TaskItem, _context: WorkflowContext): Promise<TaskItem> {
  // Mark task as in progress
  const updatedTask: TaskItem = {
    ...task,
    status: 'in_progress',
    startedAt: new Date(),
  };

  // In production, this would:
  // 1. Send task to AI agent
  // 2. Wait for completion
  // 3. Collect output

  // For now, we just mark it as needing manual execution
  console.log(`[DevelopStage] Task ${task.id}: ${task.title}`);

  return updatedTask;
}

/**
 * Verify task completion
 */
export async function verifyTask(_task: TaskItem, projectPath: string): Promise<TaskVerification> {
  const checks: TaskVerification['checks'] = [];

  // Run typecheck
  try {
    await execAsync('pnpm typecheck', { cwd: projectPath, timeout: 60000 });
    checks.push({
      name: 'TypeScript',
      type: 'typecheck',
      passed: true,
    });
  } catch (error) {
    checks.push({
      name: 'TypeScript',
      type: 'typecheck',
      passed: false,
      message: error instanceof Error ? error.message : 'Type check failed',
    });
  }

  // Run lint
  try {
    await execAsync('pnpm lint', { cwd: projectPath, timeout: 60000 });
    checks.push({
      name: 'Lint',
      type: 'lint',
      passed: true,
    });
  } catch (error) {
    checks.push({
      name: 'Lint',
      type: 'lint',
      passed: false,
      message: error instanceof Error ? error.message : 'Lint check failed',
    });
  }

  const overallPassed = checks.every((c) => c.passed);

  return {
    checks,
    overallPassed,
    verifiedAt: new Date(),
  };
}

/**
 * Complete a task
 */
export function completeTask(
  task: TaskItem,
  output: TaskItem['output'],
  verification?: TaskVerification
): TaskItem {
  return {
    ...task,
    status: verification?.overallPassed ? 'completed' : 'failed',
    completedAt: new Date(),
    output,
    verification,
  };
}

/**
 * Skip a task
 */
export function skipTask(task: TaskItem, reason: string): TaskItem {
  return {
    ...task,
    status: 'skipped',
    completedAt: new Date(),
    output: {
      filesModified: [],
      filesCreated: [],
      summary: `Skipped: ${reason}`,
    },
  };
}

/**
 * Update task status in package
 */
export function updateTasksInPackage(
  projectPath: string,
  packageId: string,
  tasks: TaskItem[],
  context: WorkflowContext
): void {
  const tasksContent = generateTasksMarkdown(context, tasks);
  PackageManager.updateTasks(projectPath, packageId, tasksContent);
}

/**
 * Execute the Develop stage
 */
export async function executeDevelopStage(
  context: WorkflowContext,
  designOutput: DesignOutput
): Promise<DevelopOutput> {
  const { projectPath, currentPackage } = context;
  const tasks = [...designOutput.tasks];

  // Process each task
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    if (task.status !== 'pending') {
      continue;
    }

    // Execute task
    const executedTask = await executeTask(task, context);
    tasks[i] = executedTask;

    // Update package if available
    if (currentPackage) {
      updateTasksInPackage(projectPath, currentPackage.id, tasks, context);
    }
  }

  // Calculate summary
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const totalTasks = tasks.length;

  const summary =
    completedTasks === totalTasks
      ? 'All tasks completed successfully'
      : `${completedTasks}/${totalTasks} tasks completed`;

  return {
    tasks,
    completedTasks,
    totalTasks,
    summary,
  };
}

/**
 * Run final verification for all tasks
 */
export async function runFinalVerification(projectPath: string): Promise<TaskVerification> {
  const checks: TaskVerification['checks'] = [];

  // Typecheck
  try {
    await execAsync('pnpm typecheck', { cwd: projectPath, timeout: 120000 });
    checks.push({ name: 'TypeScript', type: 'typecheck', passed: true });
  } catch (error) {
    checks.push({
      name: 'TypeScript',
      type: 'typecheck',
      passed: false,
      message: error instanceof Error ? error.message : 'Failed',
    });
  }

  // Lint
  try {
    await execAsync('pnpm lint', { cwd: projectPath, timeout: 120000 });
    checks.push({ name: 'Lint', type: 'lint', passed: true });
  } catch (error) {
    checks.push({
      name: 'Lint',
      type: 'lint',
      passed: false,
      message: error instanceof Error ? error.message : 'Failed',
    });
  }

  // Build (optional)
  try {
    await execAsync('pnpm build', { cwd: projectPath, timeout: 300000 });
    checks.push({ name: 'Build', type: 'build', passed: true });
  } catch (error) {
    checks.push({
      name: 'Build',
      type: 'build',
      passed: false,
      message: error instanceof Error ? error.message : 'Failed',
    });
  }

  return {
    checks,
    overallPassed: checks.filter((c) => c.type !== 'build').every((c) => c.passed),
    verifiedAt: new Date(),
  };
}
