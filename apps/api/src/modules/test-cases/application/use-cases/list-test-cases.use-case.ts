import { Inject, Injectable } from '@nestjs/common';
import { TestCase } from '../../domain/entities/test-case.entity';
import { TESTCASES_REPOSITORY, TestCaseFilter, TestCasesRepository } from '../../domain/repositories/test-cases.repository';

@Injectable()
export class ListTestCasesUseCase {
  constructor(@Inject(TESTCASES_REPOSITORY) private readonly repo: TestCasesRepository) {}

  async execute(filter?: TestCaseFilter): Promise<TestCase[]> {
    return this.repo.list(filter);
  }
}
