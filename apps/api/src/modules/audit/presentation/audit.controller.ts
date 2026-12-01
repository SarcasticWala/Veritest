// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { AuditService } from '../application/services/audit.service';

@Controller('audit')
export class AuditController {
  constructor(private readonly service: AuditService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
