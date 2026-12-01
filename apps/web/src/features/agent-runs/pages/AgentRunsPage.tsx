import { useEffect, useState } from 'react';
import { DEMO_PROJECT_ID } from '../../../shared/dev-defaults';
import { RunStatusMark } from '@/shared/components/StatusMark';
import { FindingsPanel } from '../components/FindingsPanel';
import { PipelineView } from '../components/PipelineView';
import { useListAgentRunsQuery } from '../api/agentRunsApi';

const ACTIVE_STATUSES = new Set(['queued', 'running']);

export function AgentRunsPage(): JSX.Element {
  const [pollMs, setPollMs] = useState(1500);
  const { data: runs = [], isLoading } = useListAgentRunsQuery(
    { projectId: DEMO_PROJECT_ID },
    { pollingInterval: pollMs },
  );
  const [expandedRunId, setExpandedRunId] = useState<string | null>(null);

  useEffect(() => {
    const anyActive = runs.some((run) => ACTIVE_STATUSES.has(run.status));
    setPollMs(anyActive ? 1500 : 0);
  }, [runs]);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Agent Runs</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Runs submitted from the Requirements page (or any other agent trigger) land here as records. Expand a run
          to sign off on its findings.
        </p>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : runs.length === 0 ? (
        <p className="text-sm text-muted-foreground">No agent runs yet.</p>
      ) : (
        <ul className="divide-y divide-border border border-border">
          {runs.map((run) => {
            const expanded = expandedRunId === run.id;
            return (
              <li key={run.id} className="bg-card">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-muted"
                  onClick={() => setExpandedRunId(expanded ? null : run.id)}
                >
                  <div className="min-w-0">
                    <div className="font-mono text-sm text-foreground">
                      Run <span className="font-medium">{run.id.slice(0, 8)}</span>
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      agent <span className="font-mono">{run.agentId.slice(0, 8)}</span>@{run.agentVersion} ·
                      initiated by {run.initiatedBy}
                    </div>
                  </div>
                  <RunStatusMark status={run.status} className="shrink-0" />
                </button>
                {expanded && (
                  <div className="space-y-4 border-t border-border px-4 py-4">
                    <PipelineView run={run} />
                    <FindingsPanel runId={run.id} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
