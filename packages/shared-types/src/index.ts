// Shared TypeScript contracts used by apps/web, apps/api and apps/worker.
// Keep this package dependency-free (types only) so every app can import it without pulling in runtime code.

export interface RunRef {
  runId: string;
  agentId: string;
  agentVersion: string;
}

export interface FindingDTO {
  findingId: string;
  category: string;
  severity?: string;
  description: string;
  confidence?: number;
  sourceRefs: Array<{ sourceId: string; locator: string }>;
  reviewStatus: 'draft' | 'approved' | 'rejected' | 'edited' | 'superseded';
}

export interface TestCaseDTO {
  id: string;
  projectId: string;
  externalKey?: string;
  title: string;
  preconditions?: string;
  steps: string[];
  expectedResults: string[];
  priority: 'low' | 'medium' | 'high';
  status: 'draft' | 'approved' | 'rejected' | 'edited';
  requirementId?: string;
}

export interface DefectDraftDTO {
  title: string;
  component?: string;
  environment?: string;
  preconditions?: string;
  steps: string[];
  expected: string;
  actual: string;
  severitySuggestion?: string;
  evidenceRefs: string[];
  missingFields: string[];
}

export interface RequirementDTO {
  id: string;
  projectId: string;
  externalKey?: string;
  title: string;
  description: string;
  acceptanceCriteria?: string;
  version: number;
  status: string;
  createdAt: string;
}

export interface AgentRunStepDTO {
  id: string;
  stepKey: string;
  status: string;
  attempt: number;
  error?: string;
}

export interface AgentRunDTO {
  id: string;
  projectId: string;
  agentId: string;
  agentVersion: string;
  status: 'queued' | 'running' | 'succeeded' | 'failed' | 'cancelled' | 'needs_review';
  initiatedBy: string;
  startedAt?: string;
  finishedAt?: string;
  steps: AgentRunStepDTO[];
}
