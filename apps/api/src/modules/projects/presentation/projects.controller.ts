// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { ProjectsService } from '../application/services/projects.service';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly service: ProjectsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
