// Jira / Git / CI connector interfaces. Read-first; every write action requires explicit
// user confirmation at the API layer (TRD Section 6) — these stubs implement neither reads nor writes yet.

export interface IntegrationConnector {
  readonly provider: 'jira' | 'github' | 'gitlab' | 'ci';
  testConnection(): Promise<{ ok: boolean }>;
}

export class StubJiraConnector implements IntegrationConnector {
  readonly provider = 'jira' as const;

  async testConnection(): Promise<{ ok: boolean }> {
    return { ok: false };
  }
}
