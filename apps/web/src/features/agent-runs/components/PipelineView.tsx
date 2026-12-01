import type { AgentRunDTO, AgentRunStepDTO } from '@veritest/shared-types';
import { cn } from '@/lib/utils';
import { PIPELINE_NODE_CONFIG, StatusGlyph } from '@/shared/components/StatusMark';

type PipelineNodeState = 'pending' | 'active' | 'done' | 'failed';

interface PipelineNode {
  key: string;
  label: string;
  state: PipelineNodeState;
}

const TERMINAL_OUTCOME_LABEL: Record<string, string> = {
  needs_review: 'Needs Review',
  succeeded: 'Succeeded',
  failed: 'Failed',
  cancelled: 'Cancelled',
};

function stepState(step: AgentRunStepDTO): PipelineNodeState {
  if (step.status === 'failed') return 'failed';
  if (step.status === 'completed') return 'done';
  return 'active';
}

function stepLabel(stepKey: string): string {
  return stepKey
    .split('_')
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(' ');
}

function buildNodes(run: AgentRunDTO): PipelineNode[] {
  const nodes: PipelineNode[] = [
    { key: 'queued', label: 'Queued', state: run.status === 'queued' ? 'active' : 'done' },
  ];

  if (run.steps.length === 0) {
    nodes.push({
      key: 'processing',
      label: 'Processing',
      state: run.status === 'running' ? 'active' : run.status === 'queued' ? 'pending' : 'done',
    });
  } else {
    for (const step of run.steps) {
      nodes.push({ key: step.id, label: stepLabel(step.stepKey), state: stepState(step) });
    }
  }

  const isTerminal = run.status in TERMINAL_OUTCOME_LABEL;
  let outcomeState: PipelineNodeState = 'pending';
  if (run.status === 'failed' || run.status === 'cancelled') outcomeState = 'failed';
  // needs_review is awaiting a human, not fully resolved — matches RUN_STATUS_CONFIG's own
  // "bracketed/in-motion" treatment of this status, not the "done" mark succeeded would get.
  else if (run.status === 'needs_review') outcomeState = 'active';
  else if (run.status === 'succeeded') outcomeState = 'done';

  nodes.push({
    key: 'outcome',
    label: isTerminal ? TERMINAL_OUTCOME_LABEL[run.status] : 'Pending',
    state: outcomeState,
  });

  return nodes;
}

/**
 * A CI-style pipeline/DAG view of one agent run's lifecycle: queued -> each AgentRunStep -> the
 * terminal outcome, each node a printed StatusMark glyph (never just a color), connected by a
 * hairline that lights up only once both ends have been reached.
 */
export function PipelineView({ run }: { run: AgentRunDTO }): JSX.Element {
  const nodes = buildNodes(run);

  return (
    <div className="flex items-stretch overflow-x-auto py-1">
      {nodes.map((node, i) => {
        const config = PIPELINE_NODE_CONFIG[node.state];
        const nextNode = nodes[i + 1];
        const connectorLit = node.state === 'done' || (node.state === 'failed' && Boolean(nextNode));
        return (
          <div key={node.key} className="flex shrink-0 items-center">
            <div className="flex flex-col items-center gap-1.5 px-2">
              <div
                className={cn(
                  'flex size-7 items-center justify-center border',
                  node.state === 'failed' ? 'border-destructive' : 'border-border',
                )}
              >
                <StatusGlyph shape={config.shape} className={cn('size-3.5', config.colorClassName)} />
              </div>
              <span className="max-w-20 text-center text-[11px] leading-tight text-muted-foreground">
                {node.label}
              </span>
            </div>
            {nextNode && (
              <div
                className={cn('h-px w-8 self-start mt-3.5', connectorLit ? 'bg-foreground' : 'bg-border')}
                aria-hidden
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
