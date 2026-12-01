// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { WorkspacesController } from './presentation/workspaces.controller';
import { WorkspacesService } from './application/services/workspaces.service';
import { WORKSPACES_REPOSITORY } from './domain/repositories/workspaces.repository';
import { PrismaWorkspacesRepository } from './infrastructure/persistence/workspaces.repository';

@Module({
  controllers: [WorkspacesController],
  providers: [WorkspacesService, { provide: WORKSPACES_REPOSITORY, useClass: PrismaWorkspacesRepository }],
  exports: [WORKSPACES_REPOSITORY],
})
export class WorkspacesModule {}
