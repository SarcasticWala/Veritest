// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { USERS_REPOSITORY, UsersRepository } from '../../domain/repositories/users.repository';

@Injectable()
export class UsersService {
  constructor(@Inject(USERS_REPOSITORY) private readonly repo: UsersRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
