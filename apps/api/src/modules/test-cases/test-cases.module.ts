// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { TestCasesController } from './presentation/test-cases.controller';
import { TestCasesService } from './application/services/test-cases.service';
import { TESTCASES_REPOSITORY } from './domain/repositories/test-cases.repository';
import { PrismaTestCasesRepository } from './infrastructure/persistence/test-cases.repository';

@Module({
  controllers: [TestCasesController],
  providers: [TestCasesService, { provide: TESTCASES_REPOSITORY, useClass: PrismaTestCasesRepository }],
  exports: [TESTCASES_REPOSITORY],
})
export class TestCasesModule {}
