// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { DefectsService } from '../application/services/defects.service';

@Controller('defects')
export class DefectsController {
  constructor(private readonly service: DefectsService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
