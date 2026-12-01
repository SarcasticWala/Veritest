// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { FINDINGS_REPOSITORY, FindingsRepository } from '../../domain/repositories/findings.repository';

@Injectable()
export class FindingsService {
  constructor(@Inject(FINDINGS_REPOSITORY) private readonly repo: FindingsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
