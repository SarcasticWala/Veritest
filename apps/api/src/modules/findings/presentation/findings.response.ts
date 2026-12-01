import { Finding } from '../domain/entities/finding.entity';

export class FindingResponse {
  findingId!: string;
  runId!: string;
  category!: string;
  severity?: string | null;
  description!: string;
  confidence?: number | null;
  sourceRefs!: Array<{ sourceId: string; locator: string }>;
  reviewStatus!: string;
  createdAt!: string;

  static fromDomain(finding: Finding): FindingResponse {
    const response = new FindingResponse();
    response.findingId = finding.id;
    response.runId = finding.runId;
    response.category = finding.category;
    response.severity = finding.severity;
    response.description = finding.description;
    response.confidence = finding.confidence;
    response.sourceRefs = finding.sourceRefs;
    response.reviewStatus = finding.reviewStatus;
    response.createdAt = finding.createdAt.toISOString();
    return response;
  }
}
