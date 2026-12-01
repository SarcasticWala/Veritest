// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { ExecutionsRepository } from '../../domain/repositories/executions.repository';

/** TODO: wire to Prisma (see Imported/connected execution runs. Prisma model: ExecutionRun / TestResult.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaExecutionsRepository implements ExecutionsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
