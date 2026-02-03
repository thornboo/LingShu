/**
 * Workflow Engine Type Definitions
 * Phase 2: Four-stage workflow (Evaluate → Analyze → Design → Develop)
 */

// ============================================================================
// Execution Mode
// ============================================================================

/**
 * Execution mode determines which stages to run
 * - tweak: Skip Design stage (single-point modifications)
 * - lite: Simplified Design (no multi-proposal comparison)
 * - standard: Full four-stage workflow
 */
export type ExecutionMode = 'tweak' | 'lite' | 'standard';

// ============================================================================
// Workflow Definition
// ============================================================================

/**
 * Workflow definition
 */
export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  stages: WorkflowStage[];
  defaultMode: ExecutionMode;
}

/**
 * Workflow stage definition
 */
export interface WorkflowStage {
  id: 'evaluate' | 'analyze' | 'design' | 'develop';
  name: string;
  description: string;
  required: boolean;
}

/**
 * Stage execution status
 */
export interface StageStatus {
  stage: WorkflowStage['id'];
  status: 'pending' | 'in_progress' | 'completed' | 'skipped' | 'failed';
  startedAt?: Date;
  completedAt?: Date;
  output?: unknown;
  error?: string;
}

// ============================================================================
// Evaluate Stage
// ============================================================================

/**
 * Evaluation result from Evaluate stage
 */
export interface EvaluationResult {
  /** Overall score (0-10) */
  score: number;
  /** Score breakdown by dimension */
  dimensions: {
    /** Goal clarity (0-10) */
    goalClarity: number;
    /** Scope definition (0-10) */
    scopeDefinition: number;
    /** Acceptance criteria (0-10) */
    acceptanceCriteria: number;
    /** Constraints (0-10) */
    constraints: number;
  };
  /** Evaluation feedback */
  feedback: string;
  /** Follow-up questions (when score < 7) */
  questions?: string[];
}

/**
 * Evaluate stage output
 */
export interface EvaluateOutput {
  /** Original user request */
  originalRequest: string;
  /** Clarified request after Q&A */
  clarifiedRequest: string;
  /** Final evaluation score */
  score: number;
  /** Determined complexity */
  complexity: ExecutionMode;
  /** Next stage to execute */
  nextStage: 'analyze' | 'design' | 'develop';
}

// ============================================================================
// Analyze Stage
// ============================================================================

/**
 * Project information from analysis
 */
export interface ProjectInfo {
  name: string;
  type: 'electron' | 'web' | 'node' | 'unknown';
  framework: string[];
  language: 'typescript' | 'javascript';
}

/**
 * Relevant file information
 */
export interface RelevantFile {
  path: string;
  relevance: number;
  summary: string;
}

/**
 * Code patterns detected
 */
export interface CodePatterns {
  componentStyle: string;
  stateManagement: string;
  fileNaming: string;
}

/**
 * Analysis context
 */
export interface AnalyzeContext {
  projectInfo: ProjectInfo;
  relevantFiles: RelevantFile[];
  patterns: CodePatterns;
  constraints?: {
    designSystem?: string;
    codeStyle?: string;
  };
}

/**
 * Analyze stage output
 */
export interface AnalyzeOutput {
  context: AnalyzeContext;
  impactAnalysis: {
    filesToModify: string[];
    filesToCreate: string[];
    potentialRisks: string[];
  };
  recommendations: string[];
}

// ============================================================================
// Design Stage
// ============================================================================

/**
 * Design proposal
 */
export interface DesignProposal {
  id: string;
  name: string;
  description: string;
  pros: string[];
  cons: string[];
  effort: 'low' | 'medium' | 'high';
  risk: 'low' | 'medium' | 'high';
  recommended: boolean;
}

/**
 * Design stage output
 */
export interface DesignOutput {
  proposals: DesignProposal[];
  selectedProposal?: string;
  tasks: TaskItem[];
}

// ============================================================================
// Develop Stage
// ============================================================================

/**
 * Task item for development
 */
export interface TaskItem {
  id: string;
  parentId?: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'skipped';
  assignedAgent?: string;
  startedAt?: Date;
  completedAt?: Date;
  output?: {
    filesModified: string[];
    filesCreated: string[];
    summary: string;
  };
  verification?: TaskVerification;
}

/**
 * Task verification result
 */
export interface TaskVerification {
  checks: {
    name: string;
    type: 'typecheck' | 'lint' | 'build' | 'custom';
    passed: boolean;
    message?: string;
  }[];
  overallPassed: boolean;
  verifiedAt: Date;
}

/**
 * Develop stage output
 */
export interface DevelopOutput {
  tasks: TaskItem[];
  completedTasks: number;
  totalTasks: number;
  summary: string;
}

// ============================================================================
// Solution Package
// ============================================================================

/**
 * Solution package (stored in .lingshu/tasks/)
 */
export interface SolutionPackage {
  /** Package ID (YYYYMMDDHHMM_feature-slug) */
  id: string;
  /** Display name */
  name: string;
  /** Execution mode */
  mode: ExecutionMode;
  /** Current stage */
  currentStage?: WorkflowStage['id'];
  /** Stage outputs */
  stages: {
    evaluate?: EvaluateOutput;
    analyze?: AnalyzeOutput;
    design?: DesignOutput;
    develop?: DevelopOutput;
  };
  /** Timestamps */
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  archivedAt?: Date;
}

// ============================================================================
// Workflow Context
// ============================================================================

/**
 * Workflow execution context
 */
export interface WorkflowContext {
  /** User's original request */
  userRequest: string;
  /** Project path */
  projectPath: string;
  /** Project info (from analyze) */
  projectInfo?: ProjectInfo;
  /** Current solution package */
  currentPackage?: SolutionPackage;
  /** Current stage */
  currentStage?: WorkflowStage['id'];
  /** Workflow options */
  options: WorkflowOptions;
}

/**
 * Workflow options
 */
export interface WorkflowOptions {
  /** Execution mode (auto = determine from evaluation) */
  mode?: ExecutionMode | 'auto';
  /** Skip evaluate stage (dangerous) */
  skipEvaluate?: boolean;
  /** Skip design stage */
  skipDesign?: boolean;
  /** Auto-approve proposals */
  autoApprove?: boolean;
  /** Max retries for failed tasks */
  maxRetries?: number;
}

// ============================================================================
// Workflow Events
// ============================================================================

/**
 * Workflow event types
 */
export type WorkflowEventType =
  | 'workflow:started'
  | 'workflow:completed'
  | 'workflow:failed'
  | 'stage:started'
  | 'stage:completed'
  | 'stage:failed'
  | 'task:started'
  | 'task:completed'
  | 'task:failed'
  | 'question:asked'
  | 'proposal:selected';

/**
 * Workflow event
 */
export interface WorkflowEvent {
  type: WorkflowEventType;
  timestamp: Date;
  packageId: string;
  stage?: WorkflowStage['id'];
  taskId?: string;
  data?: unknown;
}
