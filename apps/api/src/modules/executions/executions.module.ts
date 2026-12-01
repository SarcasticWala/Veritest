// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { ExecutionsController } from './presentation/executions.controller';
import { ExecutionsService } from './application/services/executions.service';
import { EXECUTIONS_REPOSITORY } from './domain/repositories/executions.repository';
import { PrismaExecutionsRepository } from './infrastructure/persistence/executions.repository';

@Module({
  controllers: [ExecutionsController],
  providers: [ExecutionsService, { provide: EXECUTIONS_REPOSITORY, useClass: PrismaExecutionsRepository }],
  exports: [EXECUTIONS_REPOSITORY],
})
export class ExecutionsModule {}
