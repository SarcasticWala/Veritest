// Agent registry + orchestration contracts — TRD Section 3.
// One registry models all 44 catalogued capabilities as versioned AgentDefinitions.
// Adding capability #45 is a new definition here, never a new service.

export type Wave = 'mvp' | 'phase2' | 'phase3';
export type AgentDomainName =
  | 'requirements'
  | 'test_design'
  | 'api'
  | 'automation'
  | 'execution'
  | 'defects'
  | 'release'
  | 'specialist';

export interface AgentDefinition {
  id: string;
  key: string;
  name: string;
  version: string;
  domain: AgentDomainName;
  wave: Wave;
  inputSchema: unknown;
  outputSchema: unknown;
  allowedTools: string[];
  modelPolicy: Record<string, unknown>;
  enabled: boolean;
}

export interface AgentStepContext {
  runId: string;
  projectId: string;
  stepKey: string;
}

export interface AgentTool {
  name: string;
  /** Tools are allowlisted per agent definition; never invoked outside that allowlist. */
  invoke(input: unknown, ctx: AgentStepContext): Promise<unknown>;
}

export interface AgentRegistry {
  get(key: string, version?: string): Promise<AgentDefinition | null>;
  list(filter?: { domain?: AgentDomainName; wave?: Wave; enabledOnly?: boolean }): Promise<AgentDefinition[]>;
}

/** In-memory registry for local dev/tests; the real implementation backs onto Prisma's AgentDefinition table. */
export class InMemoryAgentRegistry implements AgentRegistry {
  constructor(private readonly definitions: AgentDefinition[] = []) {}

  async get(key: string, version?: string): Promise<AgentDefinition | null> {
    const candidates = this.definitions.filter((d) => d.key === key);
    if (!version) return candidates[0] ?? null;
    return candidates.find((d) => d.version === version) ?? null;
  }

  async list(filter?: { domain?: AgentDomainName; wave?: Wave; enabledOnly?: boolean }): Promise<AgentDefinition[]> {
    return this.definitions.filter((d) => {
      if (filter?.domain && d.domain !== filter.domain) return false;
      if (filter?.wave && d.wave !== filter.wave) return false;
      if (filter?.enabledOnly && !d.enabled) return false;
      return true;
    });
  }
}

export * from './jobs';
export * from './agents/requirement-review/types';
export * from './agents/requirement-review/heuristic';
export * from './agents/test-case-generation/types';
export * from './agents/test-case-generation/heuristic';
export * from './agents/api-contract-analysis/types';
export * from './agents/api-contract-analysis/heuristic';
