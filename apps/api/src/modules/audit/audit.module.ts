// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { AuditController } from './presentation/audit.controller';
import { AuditService } from './application/services/audit.service';
import { AUDIT_REPOSITORY } from './domain/repositories/audit.repository';
import { PrismaAuditRepository } from './infrastructure/persistence/audit.repository';

@Module({
  controllers: [AuditController],
  providers: [AuditService, { provide: AUDIT_REPOSITORY, useClass: PrismaAuditRepository }],
  exports: [AUDIT_REPOSITORY],
})
export class AuditModule {}
