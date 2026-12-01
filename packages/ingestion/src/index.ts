// File parsing and normalization for uploaded source artifacts (requirements, OpenAPI specs, code, reports).
// Stubbed parsers only in this scaffold — real parsing lands per-capability as each agent is built.

export interface ParsedSource {
  sourceId: string;
  chunks: Array<{ chunkIndex: number; text: string; sourceLocator: string }>;
}

export interface SourceParser {
  readonly supportedTypes: string[];
  parse(raw: string, sourceId: string): Promise<ParsedSource>;
}

export class PlainTextParser implements SourceParser {
  readonly supportedTypes = ['text/plain', 'text/markdown'];

  async parse(raw: string, sourceId: string): Promise<ParsedSource> {
    return {
      sourceId,
      chunks: [{ chunkIndex: 0, text: raw, sourceLocator: 'whole-document' }],
    };
  }
}
