// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { AgentRunsService } from '../application/services/agent-runs.service';

@Controller('agent-runs')
export class AgentRunsController {
  constructor(private readonly service: AgentRunsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
