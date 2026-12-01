// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { FindingsService } from '../application/services/findings.service';

@Controller('findings')
export class FindingsController {
  constructor(private readonly service: FindingsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
