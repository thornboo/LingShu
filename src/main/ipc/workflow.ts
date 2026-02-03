import type { WorkflowOptions } from '@shared/types/workflow';
import { ipcMain } from 'electron';
import * as PackageManager from '../services/workflow/PackageManager';
import { createWorkflowEngine, type WorkflowEngine } from '../services/workflow/WorkflowEngine';

const activeEngines = new Map<string, WorkflowEngine>();

export function registerWorkflowHandlers(): void {
  ipcMain.handle(
    'workflow:start',
    async (_, projectPath: string, userRequest: string, options?: WorkflowOptions) => {
      try {
        const engine = createWorkflowEngine(projectPath, options);
        activeEngines.set(projectPath, engine);
        const pkg = await engine.start(userRequest);
        return { success: true, package: pkg };
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Failed to start workflow',
        };
      }
    }
  );

  ipcMain.handle('workflow:status', async (_, projectPath: string) => {
    const engine = activeEngines.get(projectPath);
    if (!engine) {
      return { active: false };
    }
    return {
      active: true,
      package: engine.getCurrentPackage(),
      stages: engine.getStageStatuses(),
    };
  });

  ipcMain.handle('workflow:listPackages', async (_, projectPath: string) => {
    return PackageManager.listPackages(projectPath);
  });

  ipcMain.handle('workflow:getPackage', async (_, projectPath: string, packageId: string) => {
    return PackageManager.readPackage(projectPath, packageId);
  });

  ipcMain.handle('workflow:archivePackage', async (_, projectPath: string, packageId: string) => {
    return PackageManager.archivePackage(projectPath, packageId);
  });

  ipcMain.handle('workflow:deletePackage', async (_, projectPath: string, packageId: string) => {
    return PackageManager.deletePackage(projectPath, packageId);
  });

  ipcMain.handle(
    'workflow:resume',
    async (_, projectPath: string, packageId: string, options?: WorkflowOptions) => {
      try {
        const engine = createWorkflowEngine(projectPath, options);
        activeEngines.set(projectPath, engine);
        const pkg = await engine.resume(packageId);
        return { success: true, package: pkg };
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Failed to resume workflow',
        };
      }
    }
  );

  ipcMain.handle('workflow:readProposal', async (_, projectPath: string, packageId: string) => {
    return PackageManager.readProposal(projectPath, packageId);
  });

  ipcMain.handle('workflow:readTasks', async (_, projectPath: string, packageId: string) => {
    return PackageManager.readTasks(projectPath, packageId);
  });
}

export function cleanupWorkflowEngines(): void {
  activeEngines.clear();
}
