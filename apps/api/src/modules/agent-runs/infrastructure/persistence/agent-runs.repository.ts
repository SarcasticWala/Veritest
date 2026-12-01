// @generated-by scaffold-modules.mjs
import { Injectable } from '@nestjs/common';
import { AgentRunsRepository } from '../../domain/repositories/agent-runs.repository';

/** TODO: wire to Prisma (see Agent run + step tracking. Prisma model: AgentRun / AgentRunStep.) once this module's feature work is scheduled. */
@Injectable()
export class PrismaAgentRunsRepository implements AgentRunsRepository {
  async list(): Promise<unknown[]> {
    return [];
  }
}
