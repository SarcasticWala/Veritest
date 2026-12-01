// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { ReportsService } from '../application/services/reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly service: ReportsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
