// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { EXECUTIONS_REPOSITORY, ExecutionsRepository } from '../../domain/repositories/executions.repository';

@Injectable()
export class ExecutionsService {
  constructor(@Inject(EXECUTIONS_REPOSITORY) private readonly repo: ExecutionsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
