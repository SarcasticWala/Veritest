import type { ModelProvider, ModelRequest, ModelResponse } from '@veritest/model-gateway';
import { analyzeRequirement, RequirementReviewInput } from '@veritest/agent-runtime';

/**
 * Deterministic, rule-based stand-in for a real LLM call (user decision: no real model call for
 * this pass). Implements the same ModelProvider interface a real provider would, so swapping one
 * in later means writing one new class and changing one `new` call in the processor — zero
 * orchestration-code changes.
 */
export class RequirementReviewHeuristicProvider implements ModelProvider {
  readonly name = 'requirement-review-heuristic';

  async run(request: ModelRequest): Promise<ModelResponse> {
    const result = analyzeRequirement(request.input as unknown as RequirementReviewInput);
    return {
      output: result as unknown as Record<string, unknown>,
      usage: { inputTokens: 0, outputTokens: 0 },
      provider: this.name,
    };
  }
}
