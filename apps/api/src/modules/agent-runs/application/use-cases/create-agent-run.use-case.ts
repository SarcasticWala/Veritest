import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { Queue } from 'bullmq';
import type { AgentRunJobData } from '@veritest/agent-runtime';
import {
  AGENT_DEFINITION_REPOSITORY,
  AgentDefinitionRepository,
} from '../../../agents/domain/repositories/agent-definition.repository';
import { AgentRun } from '../../domain/entities/agent-run.entity';
import { AGENTRUNS_REPOSITORY, AgentRunsRepository } from '../../domain/repositories/agent-runs.repository';
import { assertRunnable } from '../../domain/rules/agent-run-eligibility.rules';
import { AGENT_RUN_QUEUE } from '../../infrastructure/queue/agent-run.queue';
import { CreateAgentRunInput } from '../interfaces/agent-run.dto';

@Injectable()
export class CreateAgentRunUseCase {
  constructor(
    @Inject(AGENTRUNS_REPOSITORY) private readonly runsRepo: AgentRunsRepository,
    @Inject(AGENT_DEFINITION_REPOSITORY) private readonly agentDefRepo: AgentDefinitionRepository,
    @Inject(AGENT_RUN_QUEUE) private readonly queue: Queue<AgentRunJobData>,
  ) {}

  async execute(input: CreateAgentRunInput): Promise<AgentRun> {
    // Idempotency: the BullMQ job id is the caller's idempotencyKey, so a duplicate submission
    // is a no-op that returns the original run instead of creating a second one.
    const existingJob = await this.queue.getJob(input.idempotencyKey);
    if (existingJob) {
      const existingRun = await this.runsRepo.findById(existingJob.data.runId);
      if (existingRun) return existingRun;
    }

    const definition = await this.agentDefRepo.findById(input.agentId);
    if (!definition) throw new NotFoundException(`Agent definition ${input.agentId} not found`);
    assertRunnable(definition, input.agentVersion);

    const run = new AgentRun(
      randomUUID(),
      input.projectId,
      definition.id,
      definition.version,
      'queued',
      input.initiatedBy,
      {},
    );
    const created = await this.runsRepo.create(run);

    await this.queue.add(
      'run',
      {
        runId: created.id,
        agentKey: definition.key,
        agentVersion: definition.version,
        projectId: input.projectId,
        input: input.input,
      },
      { jobId: input.idempotencyKey },
    );

    return created;
  }
}
