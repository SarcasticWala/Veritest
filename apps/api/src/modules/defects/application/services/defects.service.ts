// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { DEFECTS_REPOSITORY, DefectsRepository } from '../../domain/repositories/defects.repository';

@Injectable()
export class DefectsService {
  constructor(@Inject(DEFECTS_REPOSITORY) private readonly repo: DefectsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
