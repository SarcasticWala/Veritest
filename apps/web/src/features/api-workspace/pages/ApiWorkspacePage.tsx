import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useListAgentsQuery } from '../../agent-library/api/agentsApi';
import { useCreateAgentRunMutation } from '../../agent-runs/api/agentRunsApi';
import { DEMO_PROJECT_ID, DEMO_USER_ID } from '../../../shared/dev-defaults';

const EXAMPLE_SPEC = {
  openapi: '3.0.0',
  info: { title: 'Pet Store', version: '1.0.0' },
  paths: {
    '/pets': {
      get: {
        operationId: 'listPets',
        responses: { '200': { description: 'OK' } },
      },
      post: {
        operationId: 'createPet',
        parameters: [{ name: 'name', in: 'query', required: true }],
        responses: {
          '200': {
            description: 'Created',
            content: { 'application/json': { schema: { properties: { id: {}, name: {} } } } },
          },
        },
      },
    },
  },
};

const EXAMPLE_PREVIOUS_SPEC = {
  openapi: '3.0.0',
  info: { title: 'Pet Store', version: '0.9.0' },
  paths: {
    '/pets': {
      get: { operationId: 'listPets', responses: { '200': { description: 'OK' } } },
      post: {
        operationId: 'createPet',
        parameters: [],
        responses: {
          '200': {
            description: 'Created',
            content: { 'application/json': { schema: { properties: { id: {}, name: {}, ownerId: {} } } } },
          },
        },
      },
    },
    '/pets/{id}': {
      delete: { operationId: 'deletePet', responses: { '200': { description: 'OK' } } },
    },
  },
};

export function ApiWorkspacePage(): JSX.Element {
  const { data: agents = [] } = useListAgentsQuery({ domain: 'api' });
  const [createAgentRun, { isLoading: isSubmitting }] = useCreateAgentRunMutation();
  const analysisAgent = agents.find((a) => a.key === 'api_contract_analysis' && a.enabled);

  const [specTitle, setSpecTitle] = useState('');
  const [specText, setSpecText] = useState('');
  const [previousSpecText, setPreviousSpecText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastRunId, setLastRunId] = useState<string | null>(null);

  function loadExample(): void {
    setSpecTitle('Pet Store API v1.0.0');
    setSpecText(JSON.stringify(EXAMPLE_SPEC, null, 2));
    setPreviousSpecText(JSON.stringify(EXAMPLE_PREVIOUS_SPEC, null, 2));
  }

  async function handleAnalyze(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    setError(null);
    if (!analysisAgent) return;

    let spec: Record<string, unknown>;
    let previousSpec: Record<string, unknown> | undefined;
    try {
      spec = JSON.parse(specText);
      previousSpec = previousSpecText.trim() ? JSON.parse(previousSpecText) : undefined;
    } catch {
      setError('Spec and previous version must be valid JSON.');
      return;
    }

    const run = await createAgentRun({
      projectId: DEMO_PROJECT_ID,
      initiatedBy: DEMO_USER_ID,
      agentId: analysisAgent.id,
      agentVersion: analysisAgent.version,
      input: { specTitle: specTitle.trim() || 'Untitled spec', spec, previousSpec },
      idempotencyKey: crypto.randomUUID(),
    }).unwrap();
    setLastRunId(run.id);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">API Workspace</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Paste an OpenAPI spec (and optionally its previous version) and run Contract Analysis against it. Findings
          land on the{' '}
          <a href="/agent-runs" className="text-foreground underline underline-offset-4">
            Agent Runs
          </a>{' '}
          page for sign-off, same as every other agent.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Analyze a contract</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="spec-title">Spec title</Label>
              <Input id="spec-title" value={specTitle} onChange={(e) => setSpecTitle(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="spec-json">OpenAPI spec (JSON)</Label>
              <Textarea
                id="spec-json"
                rows={10}
                className="font-mono text-xs"
                value={specText}
                onChange={(e) => setSpecText(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prev-spec-json">Previous version (JSON, optional — enables breaking-change checks)</Label>
              <Textarea
                id="prev-spec-json"
                rows={10}
                className="font-mono text-xs"
                value={previousSpecText}
                onChange={(e) => setPreviousSpecText(e.target.value)}
              />
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
            <div className="flex items-center gap-4">
              <Button type="submit" disabled={!analysisAgent || isSubmitting}>
                {isSubmitting ? 'Analyzing…' : 'Analyze contract'}
              </Button>
              <Button type="button" variant="outline" onClick={loadExample}>
                Load example
              </Button>
            </div>
            {lastRunId && (
              <p className="text-xs text-muted-foreground">
                Run <code className="font-mono">{lastRunId.slice(0, 8)}</code> submitted — see Agent Runs.
              </p>
            )}
            {!analysisAgent && (
              <p className="text-xs text-destructive">
                The api_contract_analysis agent isn't enabled yet — seed the database to enable it.
              </p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
