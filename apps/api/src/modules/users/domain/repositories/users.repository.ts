// @generated-by scaffold-modules.mjs
// User identity (delegated to the trusted identity provider — TRD Section 6; no local User table).
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const USERS_REPOSITORY = Symbol('USERS_REPOSITORY');

export interface UsersRepository {
  list(): Promise<unknown[]>;
}
