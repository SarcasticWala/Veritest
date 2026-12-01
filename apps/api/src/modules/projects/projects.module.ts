// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { ProjectsController } from './presentation/projects.controller';
import { ProjectsService } from './application/services/projects.service';
import { PROJECTS_REPOSITORY } from './domain/repositories/projects.repository';
import { PrismaProjectsRepository } from './infrastructure/persistence/projects.repository';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService, { provide: PROJECTS_REPOSITORY, useClass: PrismaProjectsRepository }],
  exports: [PROJECTS_REPOSITORY],
})
export class ProjectsModule {}
