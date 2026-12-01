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

export function RequirementsPage(): JSX.Element {
  const { data: requirements = [], isLoading } = useListRequirementsQuery({ projectId: DEMO_PROJECT_ID });
  const [createRequirement, { isLoading: isCreating }] = useCreateRequirementMutation();
  const { data: agents = [] } = useListAgentsQuery({ domain: 'requirements' });
  const [createAgentRun] = useCreateAgentRunMutation();

  const reviewAgent = agents.find((a) => a.key === 'requirement_review' && a.enabled);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [acceptanceCriteria, setAcceptanceCriteria] = useState('');
  const [runningId, setRunningId] = useState<string | null>(null);
  const [lastRunId, setLastRunId] = useState<Record<string, string>>({});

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

  async function handleRunReview(requirementId: string): Promise<void> {
    if (!reviewAgent) return;
    setRunningId(requirementId);
    try {
      const run = await createAgentRun({
        projectId: DEMO_PROJECT_ID,
        initiatedBy: DEMO_USER_ID,
        agentId: reviewAgent.id,
        agentVersion: reviewAgent.version,
        input: { requirementId },
        idempotencyKey: crypto.randomUUID(),
      }).unwrap();
      setLastRunId((prev) => ({ ...prev, [requirementId]: run.id }));
    } finally {
      setRunningId(null);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Requirements</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Create requirements and run the Requirement Review agent against them. Findings land on the{' '}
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
                <TableHead className="text-right">Action</TableHead>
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
                    <Button
                      variant="outline"
                      disabled={!reviewAgent || runningId === req.id}
                      onClick={() => handleRunReview(req.id)}
                    >
                      {runningId === req.id ? 'Starting…' : 'Run requirement review'}
                    </Button>
                    {lastRunId[req.id] && (
                      <div className="mt-1 text-xs text-muted-foreground">
                        Run <code className="font-mono">{lastRunId[req.id].slice(0, 8)}</code> submitted — see Agent
                        Runs.
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        {!reviewAgent && (
          <p className="mt-3 text-xs text-destructive">
            The requirement_review agent isn't enabled yet — seed the database to enable it.
          </p>
        )}
      </div>
    </div>
  );
}
