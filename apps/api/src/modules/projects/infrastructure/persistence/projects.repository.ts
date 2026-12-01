// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { ProjectsRepository } from '../../domain/repositories/projects.repository';

/** TODO: wire to Prisma (see Project + membership. Prisma model: Project / ProjectMember.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaProjectsRepository implements ProjectsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
