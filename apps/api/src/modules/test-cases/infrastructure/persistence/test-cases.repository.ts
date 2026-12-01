// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { TestCasesRepository } from '../../domain/repositories/test-cases.repository';

/** TODO: wire to Prisma (see Test case storage. Prisma model: TestCase.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaTestCasesRepository implements TestCasesRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
