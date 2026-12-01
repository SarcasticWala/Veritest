// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { IntegrationsController } from './presentation/integrations.controller';
import { IntegrationsService } from './application/services/integrations.service';
import { INTEGRATIONS_REPOSITORY } from './domain/repositories/integrations.repository';
import { PrismaIntegrationsRepository } from './infrastructure/persistence/integrations.repository';

@Module({
  controllers: [IntegrationsController],
  providers: [IntegrationsService, { provide: INTEGRATIONS_REPOSITORY, useClass: PrismaIntegrationsRepository }],
  exports: [INTEGRATIONS_REPOSITORY],
})
export class IntegrationsModule {}
