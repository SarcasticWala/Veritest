import { Module } from '@nestjs/common';
import { FindingsController } from './presentation/findings.controller';
import { GetFindingUseCase } from './application/use-cases/get-finding.use-case';
import { ListFindingsUseCase } from './application/use-cases/list-findings.use-case';
import { ReviewFindingUseCase } from './application/use-cases/review-finding.use-case';
import { FINDINGS_REPOSITORY } from './domain/repositories/findings.repository';
import { PrismaFindingsRepository } from './infrastructure/persistence/findings.repository';

@Module({
  controllers: [FindingsController],
  providers: [
    GetFindingUseCase,
    ListFindingsUseCase,
    ReviewFindingUseCase,
    { provide: FINDINGS_REPOSITORY, useClass: PrismaFindingsRepository },
  ],
  exports: [FINDINGS_REPOSITORY],
})
export class FindingsModule {}
