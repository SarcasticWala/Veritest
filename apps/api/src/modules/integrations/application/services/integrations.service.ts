// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { INTEGRATIONS_REPOSITORY, IntegrationsRepository } from '../../domain/repositories/integrations.repository';

@Injectable()
export class IntegrationsService {
  constructor(@Inject(INTEGRATIONS_REPOSITORY) private readonly repo: IntegrationsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
