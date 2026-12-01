import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useListAgentsQuery } from '../api/agentsApi';

export function AgentLibraryPage(): JSX.Element {
  const { data: agents = [], isLoading } = useListAgentsQuery();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Agent Library</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The full catalog of agent capabilities registered in this workspace.
        </p>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Key</TableHead>
              <TableHead>Domain</TableHead>
              <TableHead>Wave</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agents.map((agent) => (
              <TableRow key={agent.id}>
                <TableCell className="font-medium text-foreground">{agent.name}</TableCell>
                <TableCell className="font-mono text-muted-foreground">{agent.key}</TableCell>
                <TableCell className="text-foreground">{agent.domain}</TableCell>
                <TableCell className="text-foreground">{agent.wave}</TableCell>
                <TableCell className="font-mono text-muted-foreground">{agent.version}</TableCell>
                <TableCell>
                  <span
                    className={
                      agent.enabled
                        ? 'border border-border px-1.5 py-0.5 text-xs font-medium tracking-wide text-success uppercase'
                        : 'border border-border px-1.5 py-0.5 text-xs font-medium tracking-wide text-muted-foreground uppercase'
                    }
                  >
                    {agent.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
