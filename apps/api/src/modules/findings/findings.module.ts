// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { FindingsController } from './presentation/findings.controller';
import { FindingsService } from './application/services/findings.service';
import { FINDINGS_REPOSITORY } from './domain/repositories/findings.repository';
import { PrismaFindingsRepository } from './infrastructure/persistence/findings.repository';

@Module({
  controllers: [FindingsController],
  providers: [FindingsService, { provide: FINDINGS_REPOSITORY, useClass: PrismaFindingsRepository }],
  exports: [FINDINGS_REPOSITORY],
})
export class FindingsModule {}
