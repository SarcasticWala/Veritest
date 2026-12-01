import { Requirement } from '../entities/requirement.entity';

export const REQUIREMENTS_REPOSITORY = Symbol('REQUIREMENTS_REPOSITORY');

export interface RequirementFilter {
  projectId?: string;
}

/** Port the application layer depends on; infrastructure provides the Prisma-backed adapter. */
export interface RequirementsRepository {
  findById(id: string): Promise<Requirement | null>;
  list(filter?: RequirementFilter): Promise<Requirement[]>;
  create(requirement: Requirement): Promise<Requirement>;
}
