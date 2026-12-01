import type { AgentRun as PrismaAgentRun, AgentRunStep } from '@prisma/client';
import { AgentRun, RunStatus } from '../../domain/entities/agent-run.entity';

type PrismaAgentRunWithSteps = PrismaAgentRun & { steps?: AgentRunStep[] };

export class AgentRunsMapper {
  static toDomain(record: PrismaAgentRunWithSteps): AgentRun {
    return new AgentRun(
      record.id,
      record.projectId,
      record.agentId,
      record.agentVersion,
      record.status as RunStatus,
      record.initiatedBy,
      (record.usage as Record<string, unknown>) ?? {},
      (record.steps ?? []).map((step) => ({
        id: step.id,
        stepKey: step.stepKey,
        status: step.status,
        attempt: step.attempt,
        error: step.error,
      })),
      record.startedAt,
      record.finishedAt,
    );
  }
}
