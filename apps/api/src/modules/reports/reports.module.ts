// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { ReportsController } from './presentation/reports.controller';
import { ReportsService } from './application/services/reports.service';
import { REPORTS_REPOSITORY } from './domain/repositories/reports.repository';
import { PrismaReportsRepository } from './infrastructure/persistence/reports.repository';

@Module({
  controllers: [ReportsController],
  providers: [ReportsService, { provide: REPORTS_REPOSITORY, useClass: PrismaReportsRepository }],
  exports: [REPORTS_REPOSITORY],
})
export class ReportsModule {}
