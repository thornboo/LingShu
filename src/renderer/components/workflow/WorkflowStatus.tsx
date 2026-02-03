import type { StageStatus } from '@shared/types/workflow';
import { CheckCircle, Circle, Loader2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WorkflowStatusProps {
  stages: StageStatus[];
  className?: string;
}

const stageNames: Record<string, string> = {
  evaluate: '评估',
  analyze: '分析',
  design: '设计',
  develop: '开发',
};

function getStageIcon(status: StageStatus['status']) {
  switch (status) {
    case 'completed':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'in_progress':
      return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
    case 'failed':
      return <XCircle className="h-4 w-4 text-red-500" />;
    case 'skipped':
      return <Circle className="h-4 w-4 text-yellow-500" />;
    default:
      return <Circle className="h-4 w-4 text-muted-foreground" />;
  }
}

export function WorkflowStatus({ stages, className }: WorkflowStatusProps) {
  if (stages.length === 0) {
    return null;
  }

  return (
    <div className={cn('flex items-center gap-4', className)}>
      {stages.map((stage, index) => (
        <div key={stage.stage} className="flex items-center gap-2">
          {getStageIcon(stage.status)}
          <span
            className={cn(
              'text-sm',
              stage.status === 'in_progress' && 'font-medium text-blue-500',
              stage.status === 'completed' && 'text-green-500',
              stage.status === 'failed' && 'text-red-500',
              stage.status === 'pending' && 'text-muted-foreground'
            )}
          >
            {stageNames[stage.stage] || stage.stage}
          </span>
          {index < stages.length - 1 && <div className="w-8 h-px bg-border" />}
        </div>
      ))}
    </div>
  );
}
