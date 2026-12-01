// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { RequirementsService } from '../application/services/requirements.service';

@Controller('requirements')
export class RequirementsController {
  constructor(private readonly service: RequirementsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
