// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { WorkflowsRepository } from '../../domain/repositories/workflows.repository';

/** TODO: wire to Prisma (see Workflow definitions chaining agents. Prisma model: WorkflowDefinition.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaWorkflowsRepository implements WorkflowsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
