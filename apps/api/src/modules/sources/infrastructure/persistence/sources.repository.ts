// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { SourcesRepository } from '../../domain/repositories/sources.repository';

/** TODO: wire to Prisma (see Uploaded source artifacts + chunks. Prisma model: SourceArtifact / DocumentChunk.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaSourcesRepository implements SourcesRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
