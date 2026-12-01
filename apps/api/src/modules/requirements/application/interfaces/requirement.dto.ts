export interface CreateRequirementInput {
  projectId: string;
  externalKey?: string;
  title: string;
  description: string;
  acceptanceCriteria?: string;
  status?: string;
}
