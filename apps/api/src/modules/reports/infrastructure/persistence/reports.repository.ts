// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { ReportsRepository } from '../../domain/repositories/reports.repository';

/** TODO: wire to Prisma (see Cross-entity QA reporting/aggregation — no dedicated table; reads from the modules above.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaReportsRepository implements ReportsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
