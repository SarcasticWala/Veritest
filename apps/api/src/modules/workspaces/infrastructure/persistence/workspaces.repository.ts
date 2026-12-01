// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { WorkspacesRepository } from '../../domain/repositories/workspaces.repository';

/** TODO: wire to Prisma (see Workspace + membership. Prisma model: Workspace / WorkspaceMember.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaWorkspacesRepository implements WorkspacesRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
