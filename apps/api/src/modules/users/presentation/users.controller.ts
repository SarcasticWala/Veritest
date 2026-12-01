// @generated-by scaffold-modules.mjs
import { Controller, Get } from '@nestjs/common';
import { UsersService } from '../application/services/users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Get()
  async list(): Promise<{ items: unknown[] }> {
    return { items: await this.service.list() };
  }
}
