import { Inject, Injectable } from '@nestjs/common';
import { Finding } from '../../domain/entities/finding.entity';
import { FINDINGS_REPOSITORY, FindingFilter, FindingsRepository } from '../../domain/repositories/findings.repository';

@Injectable()
export class ListFindingsUseCase {
  constructor(@Inject(FINDINGS_REPOSITORY) private readonly repo: FindingsRepository) {}

  async execute(filter?: FindingFilter): Promise<Finding[]> {
    return this.repo.list(filter);
  }
}
