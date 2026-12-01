// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { RequirementsController } from './presentation/requirements.controller';
import { RequirementsService } from './application/services/requirements.service';
import { REQUIREMENTS_REPOSITORY } from './domain/repositories/requirements.repository';
import { PrismaRequirementsRepository } from './infrastructure/persistence/requirements.repository';

@Module({
  controllers: [RequirementsController],
  providers: [RequirementsService, { provide: REQUIREMENTS_REPOSITORY, useClass: PrismaRequirementsRepository }],
  exports: [REQUIREMENTS_REPOSITORY],
})
export class RequirementsModule {}
