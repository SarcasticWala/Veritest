// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { WorkflowsService } from '../application/services/workflows.service';

@Controller('workflows')
export class WorkflowsController {
  constructor(private readonly service: WorkflowsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
