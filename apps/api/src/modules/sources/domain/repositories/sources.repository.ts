// @generated-by scaffold-modules.mjs
// Uploaded source artifacts + chunks. Prisma model: SourceArtifact / DocumentChunk.
// Stub only — see apps/api/src/modules/agents for the full Clean Architecture reference pattern.

export const SOURCES_REPOSITORY = Symbol('SOURCES_REPOSITORY');

export interface SourcesRepository {
  list(): Promise<unknown[]>;
}
