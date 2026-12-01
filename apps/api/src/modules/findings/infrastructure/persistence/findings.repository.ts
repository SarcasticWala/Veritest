// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { FindingsRepository } from '../../domain/repositories/findings.repository';

/** TODO: wire to Prisma (see Shared Finding table across API/code/requirement findings — do not split per domain (TRD correction).) once this module's feature work is scheduled. */
@Injectable()
export class PrismaFindingsRepository implements FindingsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
