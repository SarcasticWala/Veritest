// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { WORKSPACES_REPOSITORY, WorkspacesRepository } from '../../domain/repositories/workspaces.repository';

@Injectable()
export class WorkspacesService {
  constructor(@Inject(WORKSPACES_REPOSITORY) private readonly repo: WorkspacesRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
