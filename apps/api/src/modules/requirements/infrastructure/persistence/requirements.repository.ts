// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { RequirementsRepository } from '../../domain/repositories/requirements.repository';

/** TODO: wire to Prisma (see Requirement storage/review. Prisma model: Requirement.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaRequirementsRepository implements RequirementsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
