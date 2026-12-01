// @generated-by scaffold-modules.mjs
import { Inject, Injectable } from '@nestjs/common';
import { REPORTS_REPOSITORY, ReportsRepository } from '../../domain/repositories/reports.repository';

@Injectable()
export class ReportsService {
  constructor(@Inject(REPORTS_REPOSITORY) private readonly repo: ReportsRepository) {}

  async list(): Promise<unknown[]> {
    return this.repo.list();
  }
}
