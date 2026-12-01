import { Inject, Injectable } from '@nestjs/common';
import { Requirement } from '../../domain/entities/requirement.entity';
import {
  REQUIREMENTS_REPOSITORY,
  RequirementFilter,
  RequirementsRepository,
} from '../../domain/repositories/requirements.repository';

@Injectable()
export class ListRequirementsUseCase {
  constructor(@Inject(REQUIREMENTS_REPOSITORY) private readonly repo: RequirementsRepository) {}

  async execute(filter?: RequirementFilter): Promise<Requirement[]> {
    return this.repo.list(filter);
  }
}
