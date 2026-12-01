// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { TestCasesService } from '../application/services/test-cases.service';

@Controller('test-cases')
export class TestCasesController {
  constructor(private readonly service: TestCasesService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
