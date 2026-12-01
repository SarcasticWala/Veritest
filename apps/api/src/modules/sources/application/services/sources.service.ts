// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { SOURCES_REPOSITORY, SourcesRepository } from '../../domain/repositories/sources.repository';

@Injectable()
export class SourcesService {
  constructor(@Inject(SOURCES_REPOSITORY) private readonly repo: SourcesRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
