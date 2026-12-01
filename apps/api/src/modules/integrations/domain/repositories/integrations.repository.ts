// @generated-by scaffold-modules.mjs
// Connector configuration. Prisma model: IntegrationConnection.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const INTEGRATIONS_REPOSITORY = Symbol('INTEGRATIONS_REPOSITORY');

export interface IntegrationsRepository {
  list(): Promise<unknown[]>;
}
