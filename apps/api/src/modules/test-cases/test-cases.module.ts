import { Module } from '@nestjs/common';
import { TestCasesController } from './presentation/test-cases.controller';
import { GetTestCaseUseCase } from './application/use-cases/get-test-case.use-case';
import { ListTestCasesUseCase } from './application/use-cases/list-test-cases.use-case';
import { ReviewTestCaseUseCase } from './application/use-cases/review-test-case.use-case';
import { TESTCASES_REPOSITORY } from './domain/repositories/test-cases.repository';
import { PrismaTestCasesRepository } from './infrastructure/persistence/test-cases.repository';

@Module({
  controllers: [TestCasesController],
  providers: [
    GetTestCaseUseCase,
    ListTestCasesUseCase,
    ReviewTestCaseUseCase,
    { provide: TESTCASES_REPOSITORY, useClass: PrismaTestCasesRepository },
  ],
  exports: [TESTCASES_REPOSITORY],
})
export class TestCasesModule {}
