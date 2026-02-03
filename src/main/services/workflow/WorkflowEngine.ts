/**
 * Workflow Engine
 * Orchestrates the four-stage workflow execution
 */
import type {
  AnalyzeOutput,
  DesignOutput,
  DevelopOutput,
  EvaluateOutput,
  SolutionPackage,
  StageStatus,
  WorkflowContext,
  WorkflowEvent,
  WorkflowEventType,
  WorkflowOptions,
  WorkflowStage,
} from '@shared/types/workflow';
import * as PackageManager from './PackageManager';
import { executeAnalyzeStage } from './stages/AnalyzeStage';
import { executeDesignStage } from './stages/DesignStage';
import { executeDevelopStage, runFinalVerification } from './stages/DevelopStage';
import { executeEvaluateStage } from './stages/EvaluateStage';

/**
 * Default workflow stages
 */
const DEFAULT_STAGES: WorkflowStage[] = [
  { id: 'evaluate', name: 'Evaluate', description: 'Assess requirements', required: true },
  { id: 'analyze', name: 'Analyze', description: 'Analyze project', required: true },
  { id: 'design', name: 'Design', description: 'Design solution', required: false },
  { id: 'develop', name: 'Develop', description: 'Implement changes', required: true },
];

/**
 * Event listener type
 */
type EventListener = (event: WorkflowEvent) => void;

/**
 * Workflow Engine class
 */
export class WorkflowEngine {
  private projectPath: string;
  private options: WorkflowOptions;
  private currentPackage: SolutionPackage | null = null;
  private stageStatuses: Map<string, StageStatus> = new Map();
  private eventListeners: EventListener[] = [];

  constructor(projectPath: string, options: WorkflowOptions = {}) {
    this.projectPath = projectPath;
    this.options = {
      mode: 'auto',
      maxRetries: 3,
      ...options,
    };
  }

  /**
   * Subscribe to workflow events
   */
  on(listener: EventListener): () => void {
    this.eventListeners.push(listener);
    return () => {
      const index = this.eventListeners.indexOf(listener);
      if (index > -1) {
        this.eventListeners.splice(index, 1);
      }
    };
  }

  /**
   * Emit a workflow event
   */
  private emit(type: WorkflowEventType, data?: unknown): void {
    const event: WorkflowEvent = {
      type,
      timestamp: new Date(),
      packageId: this.currentPackage?.id || '',
      data,
    };

    for (const listener of this.eventListeners) {
      try {
        listener(event);
      } catch (error) {
        console.error('[WorkflowEngine] Event listener error:', error);
      }
    }
  }

  /**
   * Start a new workflow
   */
  async start(userRequest: string): Promise<SolutionPackage> {
    // Create solution package
    const packageName = userRequest.slice(0, 50);
    this.currentPackage = PackageManager.createPackage(
      this.projectPath,
      packageName,
      this.options.mode === 'auto' ? 'standard' : this.options.mode
    );

    this.emit('workflow:started', { request: userRequest });

    // Build context
    const context: WorkflowContext = {
      userRequest,
      projectPath: this.projectPath,
      currentPackage: this.currentPackage,
      options: this.options,
    };

    try {
      // Execute stages
      await this.executeWorkflow(context);

      // Mark as completed
      this.currentPackage.completedAt = new Date();
      PackageManager.updatePackage(this.projectPath, this.currentPackage);

      this.emit('workflow:completed');

      return this.currentPackage;
    } catch (error) {
      this.emit('workflow:failed', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      throw error;
    }
  }

  /**
   * Execute the workflow stages
   */
  private async executeWorkflow(context: WorkflowContext): Promise<void> {
    let evaluateOutput: EvaluateOutput | undefined;
    let analyzeOutput: AnalyzeOutput | undefined;
    let designOutput: DesignOutput | undefined;
    let developOutput: DevelopOutput | undefined;

    // Stage 1: Evaluate
    if (!this.options.skipEvaluate) {
      this.updateStageStatus('evaluate', 'in_progress');
      this.emit('stage:started', { stage: 'evaluate' });

      try {
        evaluateOutput = await executeEvaluateStage(context);

        if (this.currentPackage) {
          this.currentPackage.stages.evaluate = evaluateOutput;
          this.currentPackage.mode = evaluateOutput.complexity;
          PackageManager.updatePackage(this.projectPath, this.currentPackage);
        }

        this.updateStageStatus('evaluate', 'completed', evaluateOutput);
        this.emit('stage:completed', { stage: 'evaluate', output: evaluateOutput });
      } catch (error) {
        this.updateStageStatus(
          'evaluate',
          'failed',
          undefined,
          error instanceof Error ? error.message : 'Failed'
        );
        this.emit('stage:failed', { stage: 'evaluate', error });
        throw error;
      }
    }

    // Stage 2: Analyze
    this.updateStageStatus('analyze', 'in_progress');
    this.emit('stage:started', { stage: 'analyze' });

    try {
      analyzeOutput = await executeAnalyzeStage(context);

      if (this.currentPackage) {
        this.currentPackage.stages.analyze = analyzeOutput;
        PackageManager.updatePackage(this.projectPath, this.currentPackage);
        PackageManager.saveContext(this.projectPath, this.currentPackage.id, analyzeOutput.context);
      }

      context.projectInfo = analyzeOutput.context.projectInfo;

      this.updateStageStatus('analyze', 'completed', analyzeOutput);
      this.emit('stage:completed', { stage: 'analyze', output: analyzeOutput });
    } catch (error) {
      this.updateStageStatus(
        'analyze',
        'failed',
        undefined,
        error instanceof Error ? error.message : 'Failed'
      );
      this.emit('stage:failed', { stage: 'analyze', error });
      throw error;
    }

    // Stage 3: Design (skip for tweak mode)
    const mode = this.currentPackage?.mode || 'standard';
    if (mode !== 'tweak' && !this.options.skipDesign) {
      this.updateStageStatus('design', 'in_progress');
      this.emit('stage:started', { stage: 'design' });

      try {
        designOutput = await executeDesignStage(context, analyzeOutput);

        if (this.currentPackage) {
          this.currentPackage.stages.design = designOutput;
          PackageManager.updatePackage(this.projectPath, this.currentPackage);
        }

        this.updateStageStatus('design', 'completed', designOutput);
        this.emit('stage:completed', { stage: 'design', output: designOutput });
      } catch (error) {
        this.updateStageStatus(
          'design',
          'failed',
          undefined,
          error instanceof Error ? error.message : 'Failed'
        );
        this.emit('stage:failed', { stage: 'design', error });
        throw error;
      }
    } else {
      this.updateStageStatus('design', 'skipped');
      // Create minimal design output for develop stage
      designOutput = {
        proposals: [],
        tasks: analyzeOutput.impactAnalysis.filesToModify.map((file, i) => ({
          id: `task-${i + 1}`,
          title: `Modify ${file}`,
          status: 'pending' as const,
        })),
      };
    }

    // Stage 4: Develop
    this.updateStageStatus('develop', 'in_progress');
    this.emit('stage:started', { stage: 'develop' });

    try {
      developOutput = await executeDevelopStage(context, designOutput);

      if (this.currentPackage) {
        this.currentPackage.stages.develop = developOutput;
        PackageManager.updatePackage(this.projectPath, this.currentPackage);
      }

      // Run final verification
      const verification = await runFinalVerification(this.projectPath);

      this.updateStageStatus(
        'develop',
        verification.overallPassed ? 'completed' : 'failed',
        developOutput
      );
      this.emit('stage:completed', { stage: 'develop', output: developOutput, verification });
    } catch (error) {
      this.updateStageStatus(
        'develop',
        'failed',
        undefined,
        error instanceof Error ? error.message : 'Failed'
      );
      this.emit('stage:failed', { stage: 'develop', error });
      throw error;
    }
  }

  /**
   * Update stage status
   */
  private updateStageStatus(
    stageId: WorkflowStage['id'],
    status: StageStatus['status'],
    output?: unknown,
    error?: string
  ): void {
    const existing = this.stageStatuses.get(stageId);

    this.stageStatuses.set(stageId, {
      stage: stageId,
      status,
      startedAt: existing?.startedAt || (status === 'in_progress' ? new Date() : undefined),
      completedAt: ['completed', 'failed', 'skipped'].includes(status) ? new Date() : undefined,
      output,
      error,
    });

    if (this.currentPackage) {
      this.currentPackage.currentStage = stageId;
    }
  }

  /**
   * Get current stage statuses
   */
  getStageStatuses(): StageStatus[] {
    return DEFAULT_STAGES.map(
      (stage) =>
        this.stageStatuses.get(stage.id) || {
          stage: stage.id,
          status: 'pending' as const,
        }
    );
  }

  /**
   * Get current package
   */
  getCurrentPackage(): SolutionPackage | null {
    return this.currentPackage;
  }

  /**
   * Resume an existing workflow
   */
  async resume(packageId: string): Promise<SolutionPackage | null> {
    const pkg = PackageManager.readPackage(this.projectPath, packageId);
    if (!pkg) {
      return null;
    }

    this.currentPackage = pkg;
    // TODO: Resume from last incomplete stage
    return pkg;
  }
}

/**
 * Create a new workflow engine instance
 */
export function createWorkflowEngine(
  projectPath: string,
  options?: WorkflowOptions
): WorkflowEngine {
  return new WorkflowEngine(projectPath, options);
}
