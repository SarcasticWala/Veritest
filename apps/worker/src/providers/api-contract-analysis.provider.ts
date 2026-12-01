import type { ModelProvider, ModelRequest, ModelResponse } from '@veritest/model-gateway';
import { analyzeApiContract, ApiContractAnalysisInput } from '@veritest/agent-runtime';

/** Deterministic, rule-based stand-in for a real LLM call — same user decision as the other agents. */
export class ApiContractAnalysisHeuristicProvider implements ModelProvider {
  readonly name = 'api-contract-analysis-heuristic';

  async run(request: ModelRequest): Promise<ModelResponse> {
    const result = analyzeApiContract(request.input as unknown as ApiContractAnalysisInput);
    return {
      output: result as unknown as Record<string, unknown>,
      usage: { inputTokens: 0, outputTokens: 0 },
      provider: this.name,
    };
  }
}
