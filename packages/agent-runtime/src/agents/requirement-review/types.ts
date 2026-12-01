export interface RequirementReviewInput {
  requirementId: string;
  title: string;
  description: string;
  acceptanceCriteria?: string | null;
}

export interface RequirementReviewFinding {
  category: string;
  severity?: 'low' | 'medium' | 'high';
  description: string;
  confidence?: number;
  sourceRefs: Array<{ sourceId: string; locator: string }>;
}

export interface RequirementReviewOutput {
  findings: RequirementReviewFinding[];
  summary: string;
}
