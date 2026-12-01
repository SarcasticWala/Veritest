// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { PROJECTS_REPOSITORY, ProjectsRepository } from '../../domain/repositories/projects.repository';

@Injectable()
export class ProjectsService {
  constructor(@Inject(PROJECTS_REPOSITORY) private readonly repo: ProjectsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
