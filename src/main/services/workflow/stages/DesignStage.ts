/**
 * Design Stage
 * Generates solution proposals and task lists
 */
import type {
  AnalyzeOutput,
  DesignOutput,
  DesignProposal,
  TaskItem,
  WorkflowContext,
} from '@shared/types/workflow';
import * as PackageManager from '../PackageManager';

/**
 * Generate design proposals based on analysis
 */
export function generateProposals(
  _context: WorkflowContext,
  analyzeOutput: AnalyzeOutput
): DesignProposal[] {
  const { impactAnalysis } = analyzeOutput;

  // Generate a primary proposal
  const primaryProposal: DesignProposal = {
    id: 'proposal-a',
    name: 'Standard Implementation',
    description: `Implement the requested changes following existing patterns`,
    pros: [
      'Follows existing codebase conventions',
      'Minimal risk of breaking changes',
      'Easy to review and maintain',
    ],
    cons: ['May require more files to modify'],
    effort: impactAnalysis.filesToModify.length > 5 ? 'high' : 'medium',
    risk: 'low',
    recommended: true,
  };

  const proposals: DesignProposal[] = [primaryProposal];

  // Add alternative proposal for complex changes
  if (impactAnalysis.filesToModify.length > 3) {
    proposals.push({
      id: 'proposal-b',
      name: 'Refactored Implementation',
      description: 'Consolidate changes with some refactoring',
      pros: ['Cleaner architecture', 'Better long-term maintainability'],
      cons: ['Higher initial effort', 'More testing required'],
      effort: 'high',
      risk: 'medium',
      recommended: false,
    });
  }

  return proposals;
}

/**
 * Generate task list from proposal
 */
export function generateTasks(_proposal: DesignProposal, analyzeOutput: AnalyzeOutput): TaskItem[] {
  const tasks: TaskItem[] = [];
  const { impactAnalysis } = analyzeOutput;
  let taskIndex = 1;

  // Task for each file to modify
  for (const filePath of impactAnalysis.filesToModify) {
    tasks.push({
      id: `task-${taskIndex}`,
      title: `Modify ${filePath}`,
      description: `Update ${filePath} according to requirements`,
      status: 'pending',
    });
    taskIndex++;
  }

  // Task for each file to create
  for (const filePath of impactAnalysis.filesToCreate) {
    tasks.push({
      id: `task-${taskIndex}`,
      title: `Create ${filePath}`,
      description: `Create new file ${filePath}`,
      status: 'pending',
    });
    taskIndex++;
  }

  // Add verification task
  tasks.push({
    id: `task-${taskIndex}`,
    title: 'Verify changes',
    description: 'Run typecheck and lint to verify changes',
    status: 'pending',
  });

  return tasks;
}

/**
 * Generate proposal.md content
 */
export function generateProposalMarkdown(
  context: WorkflowContext,
  proposals: DesignProposal[],
  selectedProposal?: string
): string {
  const selected = proposals.find((p) => p.id === selectedProposal) || proposals[0];

  let content = `# Proposal: ${context.userRequest.slice(0, 50)}

> Created: ${new Date().toISOString()}

## Summary

${context.userRequest}

## Technical Approach

`;

  for (const proposal of proposals) {
    const isSelected = proposal.id === selected?.id;
    content += `### ${proposal.name}${isSelected ? ' (Selected)' : ''}${proposal.recommended ? ' ⭐' : ''}

${proposal.description}

**Pros:**
${proposal.pros.map((p) => `- ${p}`).join('\n')}

**Cons:**
${proposal.cons.map((c) => `- ${c}`).join('\n')}

**Effort:** ${proposal.effort} | **Risk:** ${proposal.risk}

`;
  }

  return content;
}

/**
 * Generate tasks.md content
 */
export function generateTasksMarkdown(context: WorkflowContext, tasks: TaskItem[]): string {
  let content = `# Tasks: ${context.userRequest.slice(0, 50)}

## Task List

`;

  for (const task of tasks) {
    const checkbox = task.status === 'completed' ? '[x]' : '[ ]';
    content += `- ${checkbox} **${task.id}**: ${task.title}\n`;
    if (task.description) {
      content += `  - ${task.description}\n`;
    }
  }

  content += `
## Progress

- Total: ${tasks.length}
- Completed: ${tasks.filter((t) => t.status === 'completed').length}
- Remaining: ${tasks.filter((t) => t.status === 'pending').length}
`;

  return content;
}

/**
 * Execute the Design stage
 */
export async function executeDesignStage(
  context: WorkflowContext,
  analyzeOutput: AnalyzeOutput
): Promise<DesignOutput> {
  const { projectPath, currentPackage } = context;

  // Generate proposals
  const proposals = generateProposals(context, analyzeOutput);

  // Auto-select recommended proposal for lite mode
  const selectedProposal = context.options.autoApprove
    ? proposals.find((p) => p.recommended)?.id
    : undefined;

  // Generate tasks from selected or first proposal
  const selected = proposals.find((p) => p.id === selectedProposal) || proposals[0];
  const tasks = generateTasks(selected, analyzeOutput);

  // Update package files if we have a package
  if (currentPackage) {
    const proposalContent = generateProposalMarkdown(context, proposals, selectedProposal);
    PackageManager.updateProposal(projectPath, currentPackage.id, proposalContent);

    const tasksContent = generateTasksMarkdown(context, tasks);
    PackageManager.updateTasks(projectPath, currentPackage.id, tasksContent);
  }

  return {
    proposals,
    selectedProposal,
    tasks,
  };
}

/**
 * Select a proposal
 */
export function selectProposal(designOutput: DesignOutput, proposalId: string): DesignOutput {
  const proposal = designOutput.proposals.find((p) => p.id === proposalId);
  if (!proposal) {
    throw new Error(`Proposal not found: ${proposalId}`);
  }

  return {
    ...designOutput,
    selectedProposal: proposalId,
  };
}
