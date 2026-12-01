// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { WORKFLOWS_REPOSITORY, WorkflowsRepository } from '../../domain/repositories/workflows.repository';

@Injectable()
export class WorkflowsService {
  constructor(@Inject(WORKFLOWS_REPOSITORY) private readonly repo: WorkflowsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
