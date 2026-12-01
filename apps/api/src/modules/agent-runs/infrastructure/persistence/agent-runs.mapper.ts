import type { AgentRun as PrismaAgentRun } from '@prisma/client';
import { AgentRun, RunStatus } from '../../domain/entities/agent-run.entity';

export class AgentRunsMapper {
  static toDomain(record: PrismaAgentRun): AgentRun {
    return new AgentRun(
      record.id,
      record.projectId,
      record.agentId,
      record.agentVersion,
      record.status as RunStatus,
      record.initiatedBy,
      (record.usage as Record<string, unknown>) ?? {},
      record.startedAt,
      record.finishedAt,
    );
  }
}
