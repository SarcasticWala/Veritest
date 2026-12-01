import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Requirement } from '../../domain/entities/requirement.entity';
import { REQUIREMENTS_REPOSITORY, RequirementsRepository } from '../../domain/repositories/requirements.repository';

@Injectable()
export class GetRequirementUseCase {
  constructor(@Inject(REQUIREMENTS_REPOSITORY) private readonly repo: RequirementsRepository) {}

  async execute(id: string): Promise<Requirement> {
    const found = await this.repo.findById(id);
    if (!found) throw new NotFoundException(`Requirement ${id} not found`);
    return found;
  }
}
