// Provider-agnostic LLM gateway (TRD: Model gateway component).
// Only a local stub provider ships in this scaffold — no real model calls are made.
// Wire a real provider (Anthropic/OpenAI/etc.) behind this same interface when credentials are available.

export interface ModelRequest {
  systemPrompt: string;
  input: Record<string, unknown>;
  schema: unknown;
  maxTokens?: number;
}

export interface ModelResponse {
  output: Record<string, unknown>;
  usage: { inputTokens: number; outputTokens: number };
  provider: string;
}

export interface ModelProvider {
  readonly name: string;
  run(request: ModelRequest): Promise<ModelResponse>;
}

/** Deterministic, no-network provider used for local dev and tests. */
export class LocalStubProvider implements ModelProvider {
  readonly name = 'local-stub';

  async run(request: ModelRequest): Promise<ModelResponse> {
    return {
      output: { note: 'local-stub provider — no real model call was made', echo: request.input },
      usage: { inputTokens: 0, outputTokens: 0 },
      provider: this.name,
    };
  }
}

export class ModelGateway {
  constructor(private readonly provider: ModelProvider) {}

  async run(request: ModelRequest): Promise<ModelResponse> {
    return this.provider.run(request);
  }
}

export function createModelGateway(providerName: string): ModelGateway {
  switch (providerName) {
    case 'local':
    default:
      return new ModelGateway(new LocalStubProvider());
  }
}
