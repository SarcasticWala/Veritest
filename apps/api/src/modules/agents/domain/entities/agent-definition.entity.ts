export type AgentWave = 'mvp' | 'phase2' | 'phase3';
export type AgentDomainName =
  | 'requirements'
  | 'test_design'
  | 'api'
  | 'automation'
  | 'execution'
  | 'defects'
  | 'release'
  | 'specialist';

/** Domain entity — no Prisma/Nest imports. One row here models one of the 44 catalogued capabilities. */
export class AgentDefinition {
  constructor(
    public readonly id: string,
    public readonly key: string,
    public readonly name: string,
    public readonly version: string,
    public readonly domain: AgentDomainName,
    public readonly wave: AgentWave,
    public readonly inputSchema: unknown,
    public readonly outputSchema: unknown,
    public readonly allowedTools: string[],
    public readonly modelPolicy: Record<string, unknown>,
    public readonly enabled: boolean,
  ) {}

  /** Mirrors the BRD/TRD rule: a capability is only enabled after it passes its AI evaluation gate. */
  canBeEnabled(hasPassedEvaluation: boolean): boolean {
    return hasPassedEvaluation;
  }
}
