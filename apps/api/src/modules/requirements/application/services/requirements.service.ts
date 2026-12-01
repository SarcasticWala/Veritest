// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { REQUIREMENTS_REPOSITORY, RequirementsRepository } from '../../domain/repositories/requirements.repository';

@Injectable()
export class RequirementsService {
  constructor(@Inject(REQUIREMENTS_REPOSITORY) private readonly repo: RequirementsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
