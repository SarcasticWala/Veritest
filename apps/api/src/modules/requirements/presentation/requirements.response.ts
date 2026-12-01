import { Requirement } from '../domain/entities/requirement.entity';

export class RequirementResponse {
  id!: string;
  projectId!: string;
  externalKey?: string | null;
  title!: string;
  description!: string;
  acceptanceCriteria?: string | null;
  version!: number;
  status!: string;
  createdAt!: string;

  static fromDomain(requirement: Requirement): RequirementResponse {
    const response = new RequirementResponse();
    response.id = requirement.id;
    response.projectId = requirement.projectId;
    response.externalKey = requirement.externalKey;
    response.title = requirement.title;
    response.description = requirement.description;
    response.acceptanceCriteria = requirement.acceptanceCriteria;
    response.version = requirement.version;
    response.status = requirement.status;
    response.createdAt = requirement.createdAt.toISOString();
    return response;
  }
}
