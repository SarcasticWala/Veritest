// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { TESTCASES_REPOSITORY, TestCasesRepository } from '../../domain/repositories/test-cases.repository';

@Injectable()
export class TestCasesService {
  constructor(@Inject(TESTCASES_REPOSITORY) private readonly repo: TestCasesRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
