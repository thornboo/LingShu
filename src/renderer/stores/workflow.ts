import type { SolutionPackage, StageStatus, WorkflowOptions } from '@shared/types/workflow';
import { create } from 'zustand';

interface WorkflowAPI {
  start: (
    projectPath: string,
    request: string,
    options?: WorkflowOptions
  ) => Promise<{ success: boolean; package?: SolutionPackage; error?: string }>;
  listPackages: (projectPath: string) => Promise<SolutionPackage[]>;
  status: (projectPath: string) => Promise<{
    active: boolean;
    package?: SolutionPackage;
    stages: StageStatus[];
  }>;
  archivePackage: (projectPath: string, packageId: string) => Promise<void>;
  deletePackage: (projectPath: string, packageId: string) => Promise<void>;
}

const getWorkflowAPI = (): WorkflowAPI =>
  (window.electronAPI as unknown as { workflow: WorkflowAPI }).workflow;

interface WorkflowState {
  isActive: boolean;
  currentPackage: SolutionPackage | null;
  stageStatuses: StageStatus[];
  packages: SolutionPackage[];
  isLoading: boolean;
  error: string | null;

  startWorkflow: (projectPath: string, request: string, options?: WorkflowOptions) => Promise<void>;
  loadPackages: (projectPath: string) => Promise<void>;
  getWorkflowStatus: (projectPath: string) => Promise<void>;
  archivePackage: (projectPath: string, packageId: string) => Promise<void>;
  deletePackage: (projectPath: string, packageId: string) => Promise<void>;
  clearError: () => void;
  reset: () => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  isActive: false,
  currentPackage: null,
  stageStatuses: [],
  packages: [],
  isLoading: false,
  error: null,

  startWorkflow: async (projectPath, request, options) => {
    set({ isLoading: true, error: null });

    try {
      const result = await getWorkflowAPI().start(projectPath, request, options);

      if (result.success) {
        set({
          isActive: true,
          currentPackage: result.package ?? null,
          isLoading: false,
        });
      } else {
        set({ error: result.error ?? 'Unknown error', isLoading: false });
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to start workflow',
        isLoading: false,
      });
    }
  },

  loadPackages: async (projectPath) => {
    set({ isLoading: true, error: null });

    try {
      const packages = await getWorkflowAPI().listPackages(projectPath);
      set({ packages, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load packages',
        isLoading: false,
      });
    }
  },

  getWorkflowStatus: async (projectPath) => {
    try {
      const status = await getWorkflowAPI().status(projectPath);

      if (status.active) {
        set({
          isActive: true,
          currentPackage: status.package ?? null,
          stageStatuses: status.stages,
        });
      } else {
        set({
          isActive: false,
          currentPackage: null,
          stageStatuses: [],
        });
      }
    } catch (error) {
      console.error('Failed to get workflow status:', error);
    }
  },

  archivePackage: async (projectPath, packageId) => {
    try {
      await getWorkflowAPI().archivePackage(projectPath, packageId);
      await get().loadPackages(projectPath);
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to archive package',
      });
    }
  },

  deletePackage: async (projectPath, packageId) => {
    try {
      await getWorkflowAPI().deletePackage(projectPath, packageId);
      await get().loadPackages(projectPath);
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to delete package',
      });
    }
  },

  clearError: () => set({ error: null }),

  reset: () =>
    set({
      isActive: false,
      currentPackage: null,
      stageStatuses: [],
      packages: [],
      isLoading: false,
      error: null,
    }),
}));
