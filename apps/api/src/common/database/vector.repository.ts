import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

export interface SimilarChunk {
  id: string;
  sourceId: string;
  text: string;
  distance: number;
}

/**
 * Prisma has no native pgvector column type (DocumentChunk.embedding is declared
 * Unsupported("vector(1536)") in schema.prisma), so similarity search cannot go through
 * the generated client — it must use $queryRaw with the pgvector `<=>` cosine-distance
 * operator, as corrected in TRD Section 1/12. Keep ALL vector SQL confined to this file.
 */
@Injectable()
export class VectorRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findSimilarChunks(embedding: number[], limit = 10): Promise<SimilarChunk[]> {
    const vectorLiteral = `[${embedding.join(',')}]`;
    return this.prisma.$queryRaw<SimilarChunk[]>`
      SELECT id, source_id as "sourceId", text, embedding <=> ${vectorLiteral}::vector AS distance
      FROM document_chunks
      ORDER BY embedding <=> ${vectorLiteral}::vector
      LIMIT ${limit}
    `;
  }
}
