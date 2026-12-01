import { Link } from 'react-router-dom';
import { RunStatusMark } from '@/shared/components/StatusMark';
import { useListAgentsQuery } from '../../agent-library/api/agentsApi';
import { useListAgentRunsQuery } from '../../agent-runs/api/agentRunsApi';
import { DEMO_PROJECT_ID } from '../../../shared/dev-defaults';
import { useListRequirementsQuery } from '../../requirements/api/requirementsApi';

const NEEDS_ATTENTION = new Set(['needs_review']);

export function OverviewPage(): JSX.Element {
  const { data: requirements = [] } = useListRequirementsQuery({ projectId: DEMO_PROJECT_ID });
  const { data: runs = [] } = useListAgentRunsQuery({ projectId: DEMO_PROJECT_ID });
  const { data: agents = [] } = useListAgentsQuery();

  const needsReview = runs.filter((run) => NEEDS_ATTENTION.has(run.status));
  const enabledAgents = agents.filter((a) => a.enabled).length;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">Demo Workspace — Demo Project register summary.</p>
      </div>

      {/* Register summary: one ruled line of facts, not a grid of stat tiles. */}
      <div className="flex flex-wrap items-center divide-x divide-border border border-border bg-card text-sm">
        <div className="px-4 py-3">
          <span className="font-mono text-base text-foreground">{requirements.length}</span>{' '}
          <span className="text-muted-foreground">requirements on file</span>
        </div>
        <div className="px-4 py-3">
          <span className="font-mono text-base text-foreground">{runs.length}</span>{' '}
          <span className="text-muted-foreground">agent runs recorded</span>
        </div>
        <div className="px-4 py-3">
          <span className="font-mono text-base text-running">{needsReview.length}</span>{' '}
          <span className="text-muted-foreground">awaiting your sign-off</span>
        </div>
        <div className="px-4 py-3">
          <span className="font-mono text-base text-foreground">
            {enabledAgents} / {agents.length}
          </span>{' '}
          <span className="text-muted-foreground">capabilities enabled</span>
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Needs your sign-off
        </h2>
        {needsReview.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nothing is waiting on you right now.</p>
        ) : (
          <ul className="divide-y divide-border border border-border">
            {needsReview.map((run) => (
              <li key={run.id} className="flex items-center justify-between gap-4 bg-card px-4 py-3">
                <div className="min-w-0">
                  <div className="font-mono text-sm text-foreground">
                    Run <span className="font-medium">{run.id.slice(0, 8)}</span>
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">initiated by {run.initiatedBy}</div>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <RunStatusMark status={run.status} />
                  <Link to="/agent-runs" className="text-sm text-foreground underline underline-offset-4">
                    Review
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-sm font-medium tracking-wide text-muted-foreground uppercase">Recent requirements</h2>
        {requirements.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No requirements yet —{' '}
            <Link to="/requirements" className="text-foreground underline underline-offset-4">
              create one
            </Link>
            .
          </p>
        ) : (
          <ul className="divide-y divide-border border border-border">
            {requirements.slice(0, 5).map((req) => (
              <li key={req.id} className="bg-card px-4 py-3">
                <div className="font-medium text-foreground">{req.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{req.status}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
