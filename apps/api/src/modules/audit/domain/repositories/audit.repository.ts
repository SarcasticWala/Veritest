// @generated-by scaffold-modules.mjs
// Audit event log. Prisma model: AuditEvent.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const AUDIT_REPOSITORY = Symbol('AUDIT_REPOSITORY');

export interface AuditRepository {
  list(): Promise<unknown[]>;
}
