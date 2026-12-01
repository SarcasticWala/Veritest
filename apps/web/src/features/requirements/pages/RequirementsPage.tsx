import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { useListAgentsQuery } from '../../agent-library/api/agentsApi';
import { useCreateAgentRunMutation } from '../../agent-runs/api/agentRunsApi';
import { DEMO_PROJECT_ID, DEMO_USER_ID } from '../../../shared/dev-defaults';
import { useCreateRequirementMutation, useListRequirementsQuery } from '../api/requirementsApi';

const TRIGGERABLE_AGENTS: Array<{ key: string; label: string }> = [
  { key: 'requirement_review', label: 'Run requirement review' },
  { key: 'test_case_generation', label: 'Generate test cases' },
];

export function RequirementsPage(): JSX.Element {
  const { data: requirements = [], isLoading } = useListRequirementsQuery({ projectId: DEMO_PROJECT_ID });
  const [createRequirement, { isLoading: isCreating }] = useCreateRequirementMutation();
  const { data: agents = [] } = useListAgentsQuery();
  const [createAgentRun] = useCreateAgentRunMutation();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [acceptanceCriteria, setAcceptanceCriteria] = useState('');
  const [running, setRunning] = useState<{ requirementId: string; agentKey: string } | null>(null);
  const [lastRuns, setLastRuns] = useState<Record<string, string>>({}); // `${requirementId}:${agentKey}` -> runId

  async function handleCreate(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    await createRequirement({
      projectId: DEMO_PROJECT_ID,
      title: title.trim(),
      description: description.trim(),
      acceptanceCriteria: acceptanceCriteria.trim() || undefined,
    }).unwrap();
    setTitle('');
    setDescription('');
    setAcceptanceCriteria('');
  }

  async function handleRunAgent(requirementId: string, agentKey: string): Promise<void> {
    const agent = agents.find((a) => a.key === agentKey && a.enabled);
    if (!agent) return;
    setRunning({ requirementId, agentKey });
    try {
      const run = await createAgentRun({
        projectId: DEMO_PROJECT_ID,
        initiatedBy: DEMO_USER_ID,
        agentId: agent.id,
        agentVersion: agent.version,
        input: { requirementId },
        idempotencyKey: crypto.randomUUID(),
      }).unwrap();
      setLastRuns((prev) => ({ ...prev, [`${requirementId}:${agentKey}`]: run.id }));
    } finally {
      setRunning(null);
    }
  }

  const anyAgentEnabled = TRIGGERABLE_AGENTS.some(({ key }) => agents.find((a) => a.key === key && a.enabled));

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Requirements</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Create requirements and run agents against them. Findings and generated test cases land on the{' '}
          <a href="/agent-runs" className="text-foreground underline underline-offset-4">
            Agent Runs
          </a>{' '}
          page for sign-off.
        </p>
      </div>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>New requirement</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="req-title">Title</Label>
              <Input id="req-title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="req-description">Description</Label>
              <Textarea
                id="req-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="req-ac">Acceptance criteria (optional)</Label>
              <Textarea
                id="req-ac"
                rows={2}
                value={acceptanceCriteria}
                onChange={(e) => setAcceptanceCriteria(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={isCreating}>
              {isCreating ? 'Creating…' : 'Create requirement'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-3 text-sm font-medium tracking-wide text-muted-foreground uppercase">All requirements</h2>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading…</p>
        ) : requirements.length === 0 ? (
          <p className="text-sm text-muted-foreground">No requirements yet — create one above.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Requirement</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Acceptance criteria</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requirements.map((req) => (
                <TableRow key={req.id}>
                  <TableCell>
                    <div className="font-medium text-foreground">{req.title}</div>
                    <div className="text-xs text-muted-foreground">{req.description}</div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{req.status}</TableCell>
                  <TableCell className="text-muted-foreground">{req.acceptanceCriteria || '—'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex flex-col items-end gap-2">
                      {TRIGGERABLE_AGENTS.map(({ key, label }) => {
                        const agent = agents.find((a) => a.key === key && a.enabled);
                        const isRunning = running?.requirementId === req.id && running.agentKey === key;
                        const lastRunId = lastRuns[`${req.id}:${key}`];
                        return (
                          <div key={key}>
                            <Button
                              variant="outline"
                              disabled={!agent || isRunning}
                              onClick={() => handleRunAgent(req.id, key)}
                            >
                              {isRunning ? 'Starting…' : label}
                            </Button>
                            {lastRunId && (
                              <div className="mt-1 text-xs text-muted-foreground">
                                Run <code className="font-mono">{lastRunId.slice(0, 8)}</code> submitted.
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        {!anyAgentEnabled && (
          <p className="mt-3 text-xs text-destructive">No agents are enabled yet — seed the database to enable them.</p>
        )}
      </div>
    </div>
  );
}
