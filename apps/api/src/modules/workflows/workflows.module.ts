// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { WorkflowsController } from './presentation/workflows.controller';
import { WorkflowsService } from './application/services/workflows.service';
import { WORKFLOWS_REPOSITORY } from './domain/repositories/workflows.repository';
import { PrismaWorkflowsRepository } from './infrastructure/persistence/workflows.repository';

@Module({
  controllers: [WorkflowsController],
  providers: [WorkflowsService, { provide: WORKFLOWS_REPOSITORY, useClass: PrismaWorkflowsRepository }],
  exports: [WORKFLOWS_REPOSITORY],
})
export class WorkflowsModule {}
