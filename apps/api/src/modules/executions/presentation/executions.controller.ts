// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { ExecutionsService } from '../application/services/executions.service';

@Controller('executions')
export class ExecutionsController {
  constructor(private readonly service: ExecutionsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
