import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { GetTestCaseUseCase } from '../application/use-cases/get-test-case.use-case';
import { ListTestCasesUseCase } from '../application/use-cases/list-test-cases.use-case';
import { ReviewTestCaseUseCase } from '../application/use-cases/review-test-case.use-case';
import { reviewTestCaseDtoSchema } from './test-cases.dto';
import { TestCaseResponse } from './test-cases.response';

@Controller('test-cases')
export class TestCasesController {
  constructor(
    private readonly listTestCases: ListTestCasesUseCase,
    private readonly getTestCase: GetTestCaseUseCase,
    private readonly reviewTestCase: ReviewTestCaseUseCase,
  ) {}

  @Get()
  async list(
    @Query('projectId') projectId?: string,
    @Query('requirementId') requirementId?: string,
  ): Promise<TestCaseResponse[]> {
    const testCases = await this.listTestCases.execute({ projectId, requirementId });
    return testCases.map(TestCaseResponse.fromDomain);
  }

  @Get(':id')
  async get(@Param('id') id: string): Promise<TestCaseResponse> {
    const testCase = await this.getTestCase.execute(id);
    return TestCaseResponse.fromDomain(testCase);
  }

  @Patch(':id/review')
  async review(@Param('id') id: string, @Body() body: unknown): Promise<TestCaseResponse> {
    const input = reviewTestCaseDtoSchema.parse(body);
    const testCase = await this.reviewTestCase.execute(id, input);
    return TestCaseResponse.fromDomain(testCase);
  }
}
