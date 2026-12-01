export interface ApiContractAnalysisInput {
  specTitle: string;
  spec: Record<string, unknown>;
  previousSpec?: Record<string, unknown> | null;
}

export interface ApiContractFinding {
  category: string;
  severity?: 'low' | 'medium' | 'high';
  description: string;
  confidence?: number;
  sourceRefs: Array<{ sourceId: string; locator: string }>;
}

export interface ApiContractAnalysisOutput {
  findings: ApiContractFinding[];
  summary: string;
}
