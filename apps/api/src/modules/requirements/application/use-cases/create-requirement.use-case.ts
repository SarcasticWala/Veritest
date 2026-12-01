import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Requirement } from '../../domain/entities/requirement.entity';
import { REQUIREMENTS_REPOSITORY, RequirementsRepository } from '../../domain/repositories/requirements.repository';
import { CreateRequirementInput } from '../interfaces/requirement.dto';

@Injectable()
export class CreateRequirementUseCase {
  constructor(@Inject(REQUIREMENTS_REPOSITORY) private readonly repo: RequirementsRepository) {}

  async execute(input: CreateRequirementInput): Promise<Requirement> {
    const requirement = new Requirement(
      randomUUID(),
      input.projectId,
      input.title,
      input.description,
      1,
      input.status ?? 'draft',
      new Date(),
      input.externalKey ?? null,
      input.acceptanceCriteria ?? null,
    );
    return this.repo.create(requirement);
  }
}
