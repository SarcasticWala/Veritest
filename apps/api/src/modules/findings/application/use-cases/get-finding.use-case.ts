import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Finding } from '../../domain/entities/finding.entity';
import { FINDINGS_REPOSITORY, FindingsRepository } from '../../domain/repositories/findings.repository';

@Injectable()
export class GetFindingUseCase {
  constructor(@Inject(FINDINGS_REPOSITORY) private readonly repo: FindingsRepository) {}

  async execute(id: string): Promise<Finding> {
    const found = await this.repo.findById(id);
    if (!found) throw new NotFoundException(`Finding ${id} not found`);
    return found;
  }
}
