// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { DefectsRepository } from '../../domain/repositories/defects.repository';

/** TODO: wire to Prisma (see Defect drafts. Prisma model: DefectDraft.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaDefectsRepository implements DefectsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
