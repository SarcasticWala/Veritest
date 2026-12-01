// @generated-by scaffold-modules.mjs
// Agent run + step tracking. Prisma model: AgentRun / AgentRunStep.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const AGENTRUNS_REPOSITORY = Symbol('AGENTRUNS_REPOSITORY');

export interface AgentRunsRepository {
  list(): Promise<unknown[]>;
}
