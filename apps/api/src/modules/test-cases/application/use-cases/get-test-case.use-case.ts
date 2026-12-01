import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { TestCase } from '../../domain/entities/test-case.entity';
import { TESTCASES_REPOSITORY, TestCasesRepository } from '../../domain/repositories/test-cases.repository';

@Injectable()
export class GetTestCaseUseCase {
  constructor(@Inject(TESTCASES_REPOSITORY) private readonly repo: TestCasesRepository) {}

  async execute(id: string): Promise<TestCase> {
    const found = await this.repo.findById(id);
    if (!found) throw new NotFoundException(`Test case ${id} not found`);
    return found;
  }
}
