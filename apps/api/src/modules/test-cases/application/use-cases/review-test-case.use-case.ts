import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { TestCase } from '../../domain/entities/test-case.entity';
import { TESTCASES_REPOSITORY, TestCasesRepository } from '../../domain/repositories/test-cases.repository';
import { assertValidTestCaseTransition } from '../../domain/rules/test-case-review-transition.rules';
import { ReviewTestCaseInput } from '../interfaces/test-case.dto';

@Injectable()
export class ReviewTestCaseUseCase {
  constructor(@Inject(TESTCASES_REPOSITORY) private readonly repo: TestCasesRepository) {}

  async execute(id: string, input: ReviewTestCaseInput): Promise<TestCase> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Test case ${id} not found`);

    assertValidTestCaseTransition(existing.status, input.status);

    return this.repo.updateStatus(id, input.status);
  }
}
