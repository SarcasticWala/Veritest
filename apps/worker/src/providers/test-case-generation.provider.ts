import type { ModelProvider, ModelRequest, ModelResponse } from '@veritest/model-gateway';
import { generateTestCases, TestCaseGenerationInput } from '@veritest/agent-runtime';

/** Deterministic, rule-based stand-in for a real LLM call — same user decision as requirement-review. */
export class TestCaseGenerationHeuristicProvider implements ModelProvider {
  readonly name = 'test-case-generation-heuristic';

  async run(request: ModelRequest): Promise<ModelResponse> {
    const result = generateTestCases(request.input as unknown as TestCaseGenerationInput);
    return {
      output: result as unknown as Record<string, unknown>,
      usage: { inputTokens: 0, outputTokens: 0 },
      provider: this.name,
    };
  }
}
