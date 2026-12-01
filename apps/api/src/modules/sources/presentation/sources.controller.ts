// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { SourcesService } from '../application/services/sources.service';

@Controller('sources')
export class SourcesController {
  constructor(private readonly service: SourcesService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
