// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { WorkspacesService } from '../application/services/workspaces.service';

@Controller('workspaces')
export class WorkspacesController {
  constructor(private readonly service: WorkspacesService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
