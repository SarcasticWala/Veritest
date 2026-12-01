// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { IntegrationsService } from '../application/services/integrations.service';

@Controller('integrations')
export class IntegrationsController {
  constructor(private readonly service: IntegrationsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
