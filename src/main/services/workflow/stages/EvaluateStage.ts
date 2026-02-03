/**
 * Evaluate Stage
 * Assesses user requirements and determines execution mode
 */
import type {
  EvaluateOutput,
  EvaluationResult,
  ExecutionMode,
  WorkflowContext,
} from '@shared/types/workflow';

/**
 * Minimum score required to proceed without follow-up questions
 */
const MIN_SCORE_THRESHOLD = 7;

/**
 * Weight for each evaluation dimension
 */
const DIMENSION_WEIGHTS = {
  goalClarity: 0.25,
  scopeDefinition: 0.25,
  acceptanceCriteria: 0.25,
  constraints: 0.25,
};

/**
 * Evaluate a user request
 * This is a simplified implementation - in production, this would use AI
 */
export function evaluateRequest(request: string): EvaluationResult {
  // Simple heuristic-based evaluation
  // In production, this would call an AI model

  const dimensions = {
    goalClarity: evaluateGoalClarity(request),
    scopeDefinition: evaluateScopeDefinition(request),
    acceptanceCriteria: evaluateAcceptanceCriteria(request),
    constraints: evaluateConstraints(request),
  };

  const score = calculateOverallScore(dimensions);
  const feedback = generateFeedback(dimensions, score);
  const questions = score < MIN_SCORE_THRESHOLD ? generateQuestions(dimensions) : undefined;

  return {
    score,
    dimensions,
    feedback,
    questions,
  };
}

/**
 * Evaluate goal clarity (0-10)
 */
function evaluateGoalClarity(request: string): number {
  let score = 5; // Base score

  // Check for action verbs
  const actionVerbs = [
    'add',
    'create',
    'implement',
    'fix',
    'update',
    'remove',
    'refactor',
    'optimize',
  ];
  if (actionVerbs.some((verb) => request.toLowerCase().includes(verb))) {
    score += 2;
  }

  // Check for specific nouns
  if (request.match(/\b(button|page|component|function|api|feature|bug)\b/i)) {
    score += 2;
  }

  // Penalize vague requests
  if (request.length < 20) {
    score -= 2;
  }

  return Math.max(0, Math.min(10, score));
}

/**
 * Evaluate scope definition (0-10)
 */
function evaluateScopeDefinition(request: string): number {
  let score = 5;

  // Check for file/path mentions
  if (request.match(/\.(ts|tsx|js|jsx|css|md)|\//)) {
    score += 2;
  }

  // Check for component/module names
  if (request.match(/[A-Z][a-z]+[A-Z]/)) {
    // PascalCase
    score += 2;
  }

  // Check for explicit scope boundaries
  if (request.match(/\b(only|just|specific|single)\b/i)) {
    score += 1;
  }

  return Math.max(0, Math.min(10, score));
}

/**
 * Evaluate acceptance criteria (0-10)
 */
function evaluateAcceptanceCriteria(request: string): number {
  let score = 4;

  // Check for expected behavior descriptions
  if (request.match(/\b(should|must|will|expect|when|then)\b/i)) {
    score += 2;
  }

  // Check for specific values/states
  if (request.match(/\b(true|false|null|undefined|\d+px|\d+%)\b/i)) {
    score += 2;
  }

  // Check for test-related keywords
  if (request.match(/\b(test|verify|check|ensure|validate)\b/i)) {
    score += 2;
  }

  return Math.max(0, Math.min(10, score));
}

/**
 * Evaluate constraints (0-10)
 */
function evaluateConstraints(request: string): number {
  let score = 6; // Default: no constraints is often fine

  // Check for technology constraints
  if (request.match(/\b(react|typescript|tailwind|electron)\b/i)) {
    score += 1;
  }

  // Check for performance constraints
  if (request.match(/\b(fast|performance|optimize|efficient)\b/i)) {
    score += 1;
  }

  // Check for compatibility constraints
  if (request.match(/\b(compatible|support|work with)\b/i)) {
    score += 1;
  }

  return Math.max(0, Math.min(10, score));
}

/**
 * Calculate overall score from dimensions
 */
function calculateOverallScore(dimensions: EvaluationResult['dimensions']): number {
  const weightedSum =
    dimensions.goalClarity * DIMENSION_WEIGHTS.goalClarity +
    dimensions.scopeDefinition * DIMENSION_WEIGHTS.scopeDefinition +
    dimensions.acceptanceCriteria * DIMENSION_WEIGHTS.acceptanceCriteria +
    dimensions.constraints * DIMENSION_WEIGHTS.constraints;

  return Math.round(weightedSum * 10) / 10;
}

/**
 * Generate feedback based on evaluation
 */
function generateFeedback(dimensions: EvaluationResult['dimensions'], score: number): string {
  const parts: string[] = [];

  if (score >= MIN_SCORE_THRESHOLD) {
    parts.push('Requirements are clear enough to proceed.');
  } else {
    parts.push('Some clarification is needed before proceeding.');
  }

  if (dimensions.goalClarity < 6) {
    parts.push('The goal could be more specific.');
  }
  if (dimensions.scopeDefinition < 6) {
    parts.push('The scope boundaries are unclear.');
  }
  if (dimensions.acceptanceCriteria < 6) {
    parts.push('Acceptance criteria need more detail.');
  }

  return parts.join(' ');
}

/**
 * Generate follow-up questions for low-scoring dimensions
 */
function generateQuestions(dimensions: EvaluationResult['dimensions']): string[] {
  const questions: string[] = [];

  if (dimensions.goalClarity < 6) {
    questions.push('What specific outcome do you want to achieve?');
  }
  if (dimensions.scopeDefinition < 6) {
    questions.push('Which files or components should be modified?');
  }
  if (dimensions.acceptanceCriteria < 6) {
    questions.push('How will you verify that the change is correct?');
  }
  if (dimensions.constraints < 5) {
    questions.push('Are there any technical constraints or requirements?');
  }

  return questions;
}

/**
 * Determine execution mode based on request complexity
 */
export function determineExecutionMode(request: string, score: number): ExecutionMode {
  const requestLower = request.toLowerCase();

  // Tweak mode indicators
  const tweakIndicators = ['typo', 'fix', 'change', 'update', 'rename', 'adjust'];
  const isTweak = tweakIndicators.some((ind) => requestLower.includes(ind)) && request.length < 100;

  if (isTweak) {
    return 'tweak';
  }

  // Lite mode indicators
  const liteIndicators = ['add', 'simple', 'small', 'quick'];
  const isLite = liteIndicators.some((ind) => requestLower.includes(ind)) && score >= 7;

  if (isLite) {
    return 'lite';
  }

  // Default to standard for complex requests
  return 'standard';
}

/**
 * Execute the Evaluate stage
 */
export async function executeEvaluateStage(context: WorkflowContext): Promise<EvaluateOutput> {
  const { userRequest } = context;

  // Evaluate the request
  const evaluation = evaluateRequest(userRequest);

  // Determine execution mode
  const complexity = determineExecutionMode(userRequest, evaluation.score);

  // Determine next stage based on mode
  let nextStage: 'analyze' | 'design' | 'develop';
  switch (complexity) {
    case 'tweak':
      nextStage = 'develop'; // Skip analyze and design
      break;
    case 'lite':
      nextStage = 'analyze';
      break;
    default:
      nextStage = 'analyze';
  }

  return {
    originalRequest: userRequest,
    clarifiedRequest: userRequest, // Would be updated after Q&A
    score: evaluation.score,
    complexity,
    nextStage,
  };
}

/**
 * Check if evaluation passes threshold
 */
export function evaluationPasses(result: EvaluationResult): boolean {
  return result.score >= MIN_SCORE_THRESHOLD;
}
